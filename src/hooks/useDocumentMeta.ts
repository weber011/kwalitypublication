import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

interface MetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  imagePath?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function setMetaAttr(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath = '/',
  keywords,
  imagePath = '/assets/hero-desktop-kids.png',
  noindex = false,
  jsonLd,
}: MetaOptions) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    const fullUrl = `${BUSINESS_CONFIG.siteUrl}${canonicalPath === '/' ? '/' : canonicalPath}`;
    const fullImage = imagePath.startsWith('http')
      ? imagePath
      : `${BUSINESS_CONFIG.siteUrl}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`;

    setMetaAttr('meta[name="description"]', description);
    setMetaAttr('meta[name="robots"]', noindex ? 'noindex, nofollow' : DEFAULT_ROBOTS);
    if (keywords) {
      setMetaAttr('meta[name="keywords"]', keywords);
    }

    setMetaAttr('meta[property="og:title"]', title);
    setMetaAttr('meta[property="og:description"]', description);
    setMetaAttr('meta[property="og:url"]', fullUrl);
    setMetaAttr('meta[property="og:image"]', fullImage);
    setMetaAttr('meta[property="og:image:alt"]', title);

    setMetaAttr('meta[name="twitter:title"]', title);
    setMetaAttr('meta[name="twitter:description"]', description);
    setMetaAttr('meta[name="twitter:url"]', fullUrl);
    setMetaAttr('meta[name="twitter:image"]', fullImage);
    setMetaAttr('meta[name="twitter:image:alt"]', title);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && !noindex) {
      canonical.setAttribute('href', fullUrl);
    }

    const scriptId = 'kp-page-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (jsonLdString) {
      const scriptEl = existingScript ?? document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(scriptEl);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      if (noindex) {
        setMetaAttr('meta[name="robots"]', DEFAULT_ROBOTS);
      }
      const stale = document.getElementById(scriptId);
      if (stale) stale.remove();
    };
  }, [title, description, canonicalPath, keywords, imagePath, noindex, jsonLdString]);
}
