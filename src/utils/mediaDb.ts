import { useEffect, useState } from 'react';

const DB_NAME = 'kwality_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'files';
const IDB_PREFIX = 'idb://';

const objectUrlCache = new Map<string, string>();

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export async function saveMediaBlob(
  file: File
): Promise<{ idbUrl: string; sizeLabel: string; fileName: string }> {
  const db = await openMediaDb();
  const key = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const idbUrl = `${IDB_PREFIX}${key}`;

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  const objUrl = URL.createObjectURL(file);
  objectUrlCache.set(idbUrl, objUrl);

  return {
    idbUrl,
    sizeLabel: formatFileSize(file.size),
    fileName: file.name,
  };
}

export async function resolveMediaUrl(url: string): Promise<string> {
  if (!url || !url.startsWith(IDB_PREFIX)) return url;

  const cached = objectUrlCache.get(url);
  if (cached) return cached;

  const key = url.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error);
    });
    if (!blob) return '';
    const objUrl = URL.createObjectURL(blob);
    objectUrlCache.set(url, objUrl);
    return objUrl;
  } catch {
    return '';
  }
}

export async function deleteMediaBlob(url?: string): Promise<void> {
  if (!url || !url.startsWith(IDB_PREFIX)) return;
  const cached = objectUrlCache.get(url);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(url);
  }
  const key = url.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore cleanup error
  }
}

export function useResolvedMediaUrl(url?: string): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!url) return '';
    if (!url.startsWith(IDB_PREFIX)) return url;
    return objectUrlCache.get(url) ?? '';
  });

  useEffect(() => {
    let active = true;
    if (!url) {
      setResolved('');
      return;
    }
    if (!url.startsWith(IDB_PREFIX)) {
      setResolved(url);
      return;
    }
    const cached = objectUrlCache.get(url);
    if (cached) {
      setResolved(cached);
      return;
    }
    resolveMediaUrl(url).then((res) => {
      if (active) setResolved(res);
    });
    return () => {
      active = false;
    };
  }, [url]);

  return resolved;
}
