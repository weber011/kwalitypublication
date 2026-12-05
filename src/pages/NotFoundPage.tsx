import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: `Page Not Found | ${BUSINESS_CONFIG.companyName}`,
    description: 'The requested page could not be found on Kwality Publications.',
    canonicalPath: '/',
  });

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF7FF] px-4 pt-28 pb-20">
      <div className="max-w-lg rounded-3xl border-2 border-[#DDD6FE] bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F0FF] text-[#6D28D9]">
          <BookOpen className="h-7 w-7" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#1E1B4B]">Page Not Found</h1>
        <p className="mt-3 text-sm font-medium leading-relaxed text-[#5B527A]">
          The page you are looking for may have moved or does not exist. Return to the Kwality
          Publications homepage or explore our publications catalogue.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/publications"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-2.5 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
          >
            <span>Explore Publications</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
