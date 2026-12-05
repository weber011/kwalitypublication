import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  BOOK_PRODUCTS,
  CATALOGUE_CATEGORIES,
  getCategoryBySlug,
} from '../data/catalogue';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { buildBookEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Breadcrumb } from '../components/ui/Breadcrumb';

export function PublicationDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const book = BOOK_PRODUCTS.find((b) => b.slug === slug);
  const category = getCategoryBySlug(slug);

  const [selectedMedium, setSelectedMedium] = useState<string>(
    category?.mediums.join(' & ') || book?.medium || 'English & Hindi Medium'
  );

  const itemTitle = book?.title || category?.title || 'Publication Category';

  useDocumentMeta({
    title: `${itemTitle} | Publications — ${BUSINESS_CONFIG.companyName}`,
    description:
      book?.description ||
      category?.shortDescription ||
      'Explore Kwality Publications educational book series from Nursery to Class 8.',
    canonicalPath: `/publications/${slug}`,
  });

  if (!book && !category) {
    return (
      <main className="mx-auto max-w-4xl px-4 pt-32 pb-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#1E1B4B]">Publication Not Found</h1>
        <p className="mt-3 text-sm text-[#5B527A]">
          The requested book category could not be located. Browse our verified publications
          catalogue below.
        </p>
        <Link
          to="/publications"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-5 py-3 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>View All Publications</span>
        </Link>
      </main>
    );
  }

  const enquirySubject = book ? book.title : category!.whatsappSubject;
  const whatsappUrl = buildWhatsAppUrl(buildBookEnquiryMessage(enquirySubject, selectedMedium));
  const relatedCategories = CATALOGUE_CATEGORIES.filter((c) => c.slug !== slug).slice(0, 3);

  return (
    <main className="pt-20">
      {/* Header Banner */}
      <section className="border-b-4 border-[#8B5CF6] bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFE7FF] py-12 text-[#1E1B4B] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            theme="light"
            items={[{ label: 'Publications', to: '/publications' }, { label: itemTitle }]}
          />
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border-2 border-[#C4B5FD] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#5B21B6]">
              {book ? book.classGrade : category!.classesCovered}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1E1B4B] sm:text-4xl lg:text-5xl">
              {itemTitle}
            </h1>
            <p className="mt-3 text-base font-bold text-[#7C3AED] sm:text-lg">
              {book ? book.description : category!.stageLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Visual / Cover Column */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-[#FAF7FF] p-6 shadow-sm sm:p-8">
                {book ? (
                  <img
                    src={book.coverImage}
                    alt={`${book.title} cover`}
                    className="mx-auto max-h-96 w-full rounded-2xl bg-white object-contain p-4 shadow-xs"
                  />
                ) : (
                  <div className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={category!.coverImage}
                        alt={`${category!.title} cover`}
                        className={`h-full w-full object-cover ${
                          category!.slug === 'middle-school' ? 'object-top' : 'object-center'
                        }`}
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full border border-[#C4B5FD] bg-white/95 px-3 py-1 text-xs font-extrabold text-[#5B21B6] shadow-sm">
                        {category!.classesCovered}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C3AED]">
                        Kwality Publications Series
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-[#1E1B4B]">
                        {category!.title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#5B527A]">
                        {category!.stageLabel}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {category!.mediums.map((m) => (
                          <span
                            key={m}
                            className="rounded-full border border-[#DDD6FE] bg-[#F5F0FF] px-3 py-1 text-xs font-extrabold text-[#5B21B6]"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 rounded-2xl border-2 border-[#DDD6FE] bg-white p-4">
                  <label
                    htmlFor="medium-preference"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#1E1B4B]"
                  >
                    Select Medium for Enquiry
                  </label>
                  <select
                    id="medium-preference"
                    value={selectedMedium}
                    onChange={(e) => setSelectedMedium(e.target.value)}
                    className="mt-2 w-full rounded-xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-semibold text-[#1E1B4B]"
                  >
                    <option value="English & Hindi Medium">English &amp; Hindi Medium (Both)</option>
                    <option value="English Medium">English Medium</option>
                    <option value="Hindi Medium">Hindi Medium</option>
                  </select>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] px-5 py-3 text-sm font-extrabold text-white shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${BUSINESS_CONFIG.generalPhones[0].e164}`}
                    className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#C4B5FD] bg-[#F5F0FF] px-4 py-2.5 text-sm font-extrabold text-[#4C1D95] hover:bg-[#EFE7FF]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS_CONFIG.generalPhones[0].display}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Detailed Overview Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-6 shadow-xs sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
                  Academic Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1E1B4B]">
                  {book ? book.description : category!.detailedOverview}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4 sm:grid-cols-3">
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Class / Stage
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#4C1D95]">
                      {book ? book.classGrade : category!.classesCovered}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Medium Available
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E1B4B]">
                      {book ? book.medium : category!.mediums.join(' & ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                      Curriculum Alignment
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#1E1B4B]">NEP 2020 &amp; NCF 2023</dd>
                  </div>
                </dl>

                {category && (
                  <>
                    <h3 className="mt-8 font-display text-xl font-bold text-[#1E1B4B]">
                      Key Pedagogical Highlights
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {category.pedagogicalHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1E1B4B]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-8 flex items-center gap-2 font-display text-xl font-bold text-[#1E1B4B]">
                      <Sparkles className="h-5 w-5 text-[#7C3AED]" />
                      <span>Available Supporting Digital &amp; Educator Resources</span>
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#5B527A]">
                      Click any supporting solution below to explore how it enriches classroom
                      teaching and student learning:
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {category.supportingResources.map((res) => (
                        <Link
                          key={res.slug}
                          to={`/digital-learning/${res.slug}`}
                          className="flex items-center justify-between rounded-2xl border-2 border-[#DDD6FE] bg-[#FAF7FF] px-4 py-3 text-sm font-extrabold text-[#4C1D95] transition-colors hover:border-[#7C3AED] hover:bg-[#EFE7FF]"
                        >
                          <span>{res.name}</span>
                          <ArrowRight className="h-4 w-4 text-[#7C3AED]" />
                        </Link>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-8 flex items-start gap-3 rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4 text-xs font-medium leading-relaxed text-[#1E1B4B]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span>
                    Subject-wise book titles, specimen inspection copies, and school/dealer order
                    details are provided directly by our publishing team upon WhatsApp or phone
                    enquiry.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Related Categories */}
          <div className="mt-14 border-t border-[#DDD6FE] pt-10">
            <h2 className="font-display text-2xl font-bold text-[#1E1B4B]">
              Explore Other Publication Categories
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {relatedCategories.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/publications/${rel.slug}`}
                  className="editorial-card rounded-2xl p-5"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                    {rel.classesCovered}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#1E1B4B]">{rel.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B527A]">
                    {rel.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9]">
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/#publications"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#5B21B6] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Publications on Homepage</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
