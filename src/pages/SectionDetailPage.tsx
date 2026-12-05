import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumb } from '../components/ui/Breadcrumb';

interface SectionDetailPageProps {
  breadcrumbLabel: string;
  pageTitle: string;
  metaDescription: string;
  canonicalPath: string;
  children: ReactNode;
}

export function SectionDetailPage({
  breadcrumbLabel,
  pageTitle,
  metaDescription,
  canonicalPath,
  children,
}: SectionDetailPageProps) {
  useDocumentMeta({
    title: `${pageTitle} | ${BUSINESS_CONFIG.companyName}`,
    description: metaDescription,
    canonicalPath,
  });

  return (
    <main className="pt-20">
      <div className="border-b border-[#DDD6FE] bg-[#FAF7FF] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Breadcrumb theme="light" items={[{ label: breadcrumbLabel }]} />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C4B5FD] bg-white px-4 py-1.5 text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE7FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {children}
    </main>
  );
}
