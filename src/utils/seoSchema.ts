import { BUSINESS_CONFIG } from '../config/business';

export interface BreadcrumbInput {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbInput[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS_CONFIG.siteUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}
