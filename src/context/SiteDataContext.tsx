import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BUSINESS_CONFIG, type PhoneContact } from '../config/business';
import { BOOK_PRODUCTS, type BookProduct } from '../data/catalogue';
import { GALLERY_VIDEOS, type GalleryVideoItem } from '../data/gallery';
import { getAdminAuthToken } from '../utils/adminAuth';
import { deleteMediaBlob } from '../utils/mediaDb';

export interface EditableContactConfig {
  email: string;
  whatsappDigits: string;
  whatsappDisplay: string;
  address: {
    line1: string;
    line2: string;
    cityStatePin: string;
  };
  generalPhones: PhoneContact[];
  dealershipPhones: PhoneContact[];
  maps: {
    embedUrl: string;
    directionsUrl: string;
    openInMapsUrl: string;
  };
}

export type LeadStatus = 'New' | 'Contacted' | 'Converted';
export type SyncMode = 'checking' | 'cloud' | 'local-file' | 'unconfigured';

export interface LeadEnquiry {
  id: string;
  role: 'Seller' | 'Distributor' | 'School';
  organizationName: string;
  name: string;
  phone: string;
  createdAt: string;
  status: LeadStatus;
  notes?: string;
}

const STORAGE_KEYS = {
  series: 'kp_admin_series_v1',
  gallery: 'kp_admin_gallery_v1',
  contact: 'kp_admin_contact_v1',
  leads: 'kp_admin_leads_v1',
} as const;

const SYNC_CHANNEL = 'kp_site_data_sync_v1';

export const DEFAULT_CONTACT_CONFIG: EditableContactConfig = {
  email: BUSINESS_CONFIG.email,
  whatsappDigits: BUSINESS_CONFIG.whatsapp.primaryDigits,
  whatsappDisplay: BUSINESS_CONFIG.whatsapp.primaryDisplay,
  address: {
    line1: BUSINESS_CONFIG.address.line1,
    line2: BUSINESS_CONFIG.address.line2,
    cityStatePin: BUSINESS_CONFIG.address.cityStatePin,
  },
  generalPhones: [...BUSINESS_CONFIG.generalPhones],
  dealershipPhones: [...BUSINESS_CONFIG.dealershipPhones],
  maps: {
    embedUrl: BUSINESS_CONFIG.maps.embedUrl,
    directionsUrl: BUSINESS_CONFIG.maps.directionsUrl,
    openInMapsUrl: BUSINESS_CONFIG.maps.openInMapsUrl,
  },
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function renumberGallery(items: GalleryVideoItem[]): GalleryVideoItem[] {
  return items.map((item, idx) => ({
    ...item,
    number: String(idx + 1).padStart(2, '0'),
    mediaType: item.mediaType ?? 'video',
  }));
}

function pushSiteDataToServer(section: 'series' | 'gallery' | 'contact', value: unknown) {
  const token = getAdminAuthToken();
  if (!token) return;
  void fetch('/api/site-data', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ section, value }),
  }).catch(() => {
    // ignore network failure; localStorage still persists locally
  });
}

interface SiteDataContextValue {
  syncMode: SyncMode;
  leadsLoading: boolean;
  refreshLeads: () => Promise<void>;

  seriesList: BookProduct[];
  englishSeries: BookProduct[];
  hindiSeries: BookProduct[];
  saveSeries: (series: BookProduct) => void;
  deleteSeries: (slug: string) => void;
  resetSeriesToDefault: () => void;

  galleryItems: GalleryVideoItem[];
  saveGalleryItem: (item: GalleryVideoItem) => void;
  deleteGalleryItem: (id: string) => void;
  resetGalleryToDefault: () => void;

  contactConfig: EditableContactConfig;
  updateContactConfig: (next: EditableContactConfig) => void;
  resetContactToDefault: () => void;

  leads: LeadEnquiry[];
  addLead: (lead: Omit<LeadEnquiry, 'id' | 'createdAt' | 'status'>) => LeadEnquiry;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  updateLeadNotes: (id: string, notes: string) => void;
  deleteLead: (id: string) => void;
  clearAllLeads: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [syncMode, setSyncMode] = useState<SyncMode>('checking');
  const [leadsLoading, setLeadsLoading] = useState(false);

  const [seriesList, setSeriesList] = useState<BookProduct[]>(() =>
    readJsonStorage<BookProduct[]>(STORAGE_KEYS.series, BOOK_PRODUCTS)
  );
  const [galleryItems, setGalleryItems] = useState<GalleryVideoItem[]>(() =>
    renumberGallery(readJsonStorage<GalleryVideoItem[]>(STORAGE_KEYS.gallery, GALLERY_VIDEOS))
  );
  const [contactConfig, setContactConfig] = useState<EditableContactConfig>(() =>
    readJsonStorage<EditableContactConfig>(STORAGE_KEYS.contact, DEFAULT_CONTACT_CONFIG)
  );
  const [leads, setLeads] = useState<LeadEnquiry[]>(() =>
    readJsonStorage<LeadEnquiry[]>(STORAGE_KEYS.leads, [])
  );

  const broadcastChange = useCallback((kind: keyof typeof STORAGE_KEYS) => {
    try {
      const ch = new BroadcastChannel(SYNC_CHANNEL);
      ch.postMessage({ kind });
      ch.close();
    } catch {
      // BroadcastChannel not supported
    }
  }, []);

  // Load shared site data from /api/site-data across devices
  useEffect(() => {
    let active = true;
    fetch('/api/site-data')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          payload: {
            configured?: boolean;
            mode?: SyncMode;
            data?: {
              series?: BookProduct[] | null;
              gallery?: GalleryVideoItem[] | null;
              contact?: EditableContactConfig | null;
            };
          } | null
        ) => {
          if (!active || !payload) return;
          if (payload.mode) setSyncMode(payload.mode);
          else setSyncMode(payload.configured ? 'cloud' : 'unconfigured');

          if (!payload.configured || !payload.data) return;

          if (Array.isArray(payload.data.series) && payload.data.series.length > 0) {
            setSeriesList(payload.data.series);
            writeJsonStorage(STORAGE_KEYS.series, payload.data.series);
          }
          if (Array.isArray(payload.data.gallery)) {
            const cleanGallery = renumberGallery(payload.data.gallery);
            setGalleryItems(cleanGallery);
            writeJsonStorage(STORAGE_KEYS.gallery, cleanGallery);
          }
          if (payload.data.contact) {
            setContactConfig(payload.data.contact);
            writeJsonStorage(STORAGE_KEYS.contact, payload.data.contact);
          }
        }
      )
      .catch(() => {
        if (active) setSyncMode('unconfigured');
      });

    return () => {
      active = false;
    };
  }, []);

  const refreshLeads = useCallback(async () => {
    const token = getAdminAuthToken();
    if (!token) return;
    setLeadsLoading(true);
    try {
      const resp = await fetch('/api/leads', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!resp.ok) return;
      const payload = (await resp.json()) as {
        configured?: boolean;
        mode?: SyncMode;
        leads?: LeadEnquiry[];
      };
      if (payload.mode) setSyncMode(payload.mode);
      if (payload.configured && Array.isArray(payload.leads)) {
        setLeads(payload.leads);
        writeJsonStorage(STORAGE_KEYS.leads, payload.leads);
      }
    } catch {
      // ignore offline error
    } finally {
      setLeadsLoading(false);
    }
  }, []);

  // Sync changes across open tabs in the same browser
  useEffect(() => {
    const syncKey = (key: string | null) => {
      if (!key || key === STORAGE_KEYS.series) {
        setSeriesList(readJsonStorage<BookProduct[]>(STORAGE_KEYS.series, BOOK_PRODUCTS));
      }
      if (!key || key === STORAGE_KEYS.gallery) {
        setGalleryItems(
          renumberGallery(readJsonStorage<GalleryVideoItem[]>(STORAGE_KEYS.gallery, GALLERY_VIDEOS))
        );
      }
      if (!key || key === STORAGE_KEYS.contact) {
        setContactConfig(
          readJsonStorage<EditableContactConfig>(STORAGE_KEYS.contact, DEFAULT_CONTACT_CONFIG)
        );
      }
      if (!key || key === STORAGE_KEYS.leads) {
        setLeads(readJsonStorage<LeadEnquiry[]>(STORAGE_KEYS.leads, []));
      }
    };

    const onStorage = (e: StorageEvent) => syncKey(e.key);
    window.addEventListener('storage', onStorage);

    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel(SYNC_CHANNEL);
      channel.onmessage = (ev) => {
        const kind = ev.data?.kind as keyof typeof STORAGE_KEYS | undefined;
        syncKey(kind ? STORAGE_KEYS[kind] : null);
      };
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      channel?.close();
    };
  }, []);

  const saveSeries = useCallback(
    (series: BookProduct) => {
      setSeriesList((prev) => {
        const exists = prev.some((s) => s.slug === series.slug);
        const next = exists
          ? prev.map((s) => (s.slug === series.slug ? series : s))
          : [...prev, series];
        writeJsonStorage(STORAGE_KEYS.series, next);
        pushSiteDataToServer('series', next);
        broadcastChange('series');
        return next;
      });
    },
    [broadcastChange]
  );

  const deleteSeries = useCallback(
    (slug: string) => {
      setSeriesList((prev) => {
        const target = prev.find((s) => s.slug === slug);
        if (target) {
          void deleteMediaBlob(target.coverImage);
          void deleteMediaBlob(target.cataloguePdf?.url);
          void deleteMediaBlob(target.orderFormPdf?.url);
        }
        const next = prev.filter((s) => s.slug !== slug);
        writeJsonStorage(STORAGE_KEYS.series, next);
        pushSiteDataToServer('series', next);
        broadcastChange('series');
        return next;
      });
    },
    [broadcastChange]
  );

  const resetSeriesToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.series);
    setSeriesList(BOOK_PRODUCTS);
    pushSiteDataToServer('series', null);
    broadcastChange('series');
  }, [broadcastChange]);

  const saveGalleryItem = useCallback(
    (item: GalleryVideoItem) => {
      setGalleryItems((prev) => {
        const exists = prev.some((g) => g.id === item.id);
        const updated = exists
          ? prev.map((g) => (g.id === item.id ? item : g))
          : [...prev, item];
        const next = renumberGallery(updated);
        writeJsonStorage(STORAGE_KEYS.gallery, next);
        pushSiteDataToServer('gallery', next);
        broadcastChange('gallery');
        return next;
      });
    },
    [broadcastChange]
  );

  const deleteGalleryItem = useCallback(
    (id: string) => {
      setGalleryItems((prev) => {
        const target = prev.find((g) => g.id === id);
        if (target) void deleteMediaBlob(target.src);
        const next = renumberGallery(prev.filter((g) => g.id !== id));
        writeJsonStorage(STORAGE_KEYS.gallery, next);
        pushSiteDataToServer('gallery', next);
        broadcastChange('gallery');
        return next;
      });
    },
    [broadcastChange]
  );

  const resetGalleryToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.gallery);
    setGalleryItems(renumberGallery(GALLERY_VIDEOS));
    pushSiteDataToServer('gallery', null);
    broadcastChange('gallery');
  }, [broadcastChange]);

  const updateContactConfig = useCallback(
    (next: EditableContactConfig) => {
      setContactConfig(next);
      writeJsonStorage(STORAGE_KEYS.contact, next);
      pushSiteDataToServer('contact', next);
      broadcastChange('contact');
    },
    [broadcastChange]
  );

  const resetContactToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.contact);
    setContactConfig(DEFAULT_CONTACT_CONFIG);
    pushSiteDataToServer('contact', null);
    broadcastChange('contact');
  }, [broadcastChange]);

  const addLead = useCallback(
    (lead: Omit<LeadEnquiry, 'id' | 'createdAt' | 'status'>): LeadEnquiry => {
      const record: LeadEnquiry = {
        ...lead,
        id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        status: 'New',
      };
      setLeads((prev) => {
        const next = [record, ...prev];
        writeJsonStorage(STORAGE_KEYS.leads, next);
        broadcastChange('leads');
        return next;
      });

      // Persist to shared backend (/api/leads) so all devices see it
      void fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify(record),
      }).catch(() => {
        // ignore network error; still saved locally
      });

      return record;
    },
    [broadcastChange]
  );

  const updateLeadStatus = useCallback(
    (id: string, status: LeadStatus) => {
      setLeads((prev) => {
        const next = prev.map((l) => (l.id === id ? { ...l, status } : l));
        writeJsonStorage(STORAGE_KEYS.leads, next);
        broadcastChange('leads');
        return next;
      });
      const token = getAdminAuthToken();
      if (token) {
        void fetch('/api/leads', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ id, status }),
        }).catch(() => {});
      }
    },
    [broadcastChange]
  );

  const updateLeadNotes = useCallback(
    (id: string, notes: string) => {
      setLeads((prev) => {
        const next = prev.map((l) => (l.id === id ? { ...l, notes } : l));
        writeJsonStorage(STORAGE_KEYS.leads, next);
        broadcastChange('leads');
        return next;
      });
      const token = getAdminAuthToken();
      if (token) {
        void fetch('/api/leads', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ id, notes }),
        }).catch(() => {});
      }
    },
    [broadcastChange]
  );

  const deleteLead = useCallback(
    (id: string) => {
      setLeads((prev) => {
        const next = prev.filter((l) => l.id !== id);
        writeJsonStorage(STORAGE_KEYS.leads, next);
        broadcastChange('leads');
        return next;
      });
      const token = getAdminAuthToken();
      if (token) {
        void fetch('/api/leads', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ id }),
        }).catch(() => {});
      }
    },
    [broadcastChange]
  );

  const clearAllLeads = useCallback(() => {
    setLeads([]);
    writeJsonStorage(STORAGE_KEYS.leads, []);
    broadcastChange('leads');
    const token = getAdminAuthToken();
    if (token) {
      void fetch('/api/leads', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ clearAll: true }),
      }).catch(() => {});
    }
  }, [broadcastChange]);

  const englishSeries = useMemo(
    () => seriesList.filter((s) => s.medium === 'English Medium'),
    [seriesList]
  );
  const hindiSeries = useMemo(
    () => seriesList.filter((s) => s.medium === 'Hindi Medium'),
    [seriesList]
  );

  const value = useMemo<SiteDataContextValue>(
    () => ({
      syncMode,
      leadsLoading,
      refreshLeads,
      seriesList,
      englishSeries,
      hindiSeries,
      saveSeries,
      deleteSeries,
      resetSeriesToDefault,
      galleryItems,
      saveGalleryItem,
      deleteGalleryItem,
      resetGalleryToDefault,
      contactConfig,
      updateContactConfig,
      resetContactToDefault,
      leads,
      addLead,
      updateLeadStatus,
      updateLeadNotes,
      deleteLead,
      clearAllLeads,
    }),
    [
      syncMode,
      leadsLoading,
      refreshLeads,
      seriesList,
      englishSeries,
      hindiSeries,
      saveSeries,
      deleteSeries,
      resetSeriesToDefault,
      galleryItems,
      saveGalleryItem,
      deleteGalleryItem,
      resetGalleryToDefault,
      contactConfig,
      updateContactConfig,
      resetContactToDefault,
      leads,
      addLead,
      updateLeadStatus,
      updateLeadNotes,
      deleteLead,
      clearAllLeads,
    ]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
