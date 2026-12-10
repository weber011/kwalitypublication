export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What books does Kwality Publications publish?',
    answer:
      'Established in 2009 in Meerut, Kwality Publications publishes NEP 2020 and NCF 2023 aligned school textbooks from Nursery to Class 8 across English Medium and Hindi Medium, plus Class 9–10 books under the Surbhi series covering core subjects, computer/AI, GK, reasoning, moral values, Sanskrit, and art.',
  },
  {
    question: 'Which English Medium and Hindi Medium book series are available?',
    answer:
      'Kwality Publications offers 9 English Medium series — Decent, Green Lamp, Red Rose, Blue Heavens, Excellent, Flora, Zippy, Skooby, and Little Wings (Nursery–UKG) — and 8 Hindi Medium series — Jyoti, Mahima, Aastha, Kanika, Tanya, Vani, Neera, and Surbhi (Classes 9–10).',
  },
  {
    question: 'How can schools and booksellers download series catalogues and order forms?',
    answer:
      'Every series card in the Featured Series and Publications sections includes a Download button that provides direct PDF downloads for the Series Catalogue and 2027 Order Form, along with subject coverage details.',
  },
  {
    question: 'What is AI Genie and what digital learning tools are included?',
    answer:
      'AI Genie is Kwality Publications’ textbook-aligned AI academic assistant for chapter doubt resolution, lesson plans, MCQs, worksheets, and Teacher’s Manuals. The ecosystem also includes Video Lectures, Interactive E-Books, Animations, Test Paper Generator, Language Translator, Worksheets, and Teacher’s Manuals / E-Guides.',
  },
  {
    question: 'Are Kwality Publications textbooks aligned with NEP 2020 and NCF 2023?',
    answer:
      'Yes. Kwality Publications’ school book series are developed in alignment with the National Education Policy (NEP 2020), National Curriculum Framework (NCF 2023), and NCERT syllabus guidelines, emphasizing conceptual clarity, activity-based learning, and Higher Order Thinking Skills (HOTS).',
  },
  {
    question: 'How can booksellers, distributors, or schools partner with Kwality Publications?',
    answer:
      'Schools, retailers, wholesalers, and book distributors across India can submit an enquiry through the Dealership page or Welcome Enquiry popup, or contact the Meerut head office at +91 9012324445, +91 9927600607, or kwalitypublications@gmail.com.',
  },
];

export function buildFaqPageSchema(items: FaqItem[], pageUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: pageUrl,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
