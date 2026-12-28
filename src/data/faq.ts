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
    question: 'Are Kwality Publications textbooks aligned with NEP 2020 and NCF 2023?',
    answer:
      'Yes. All core series are crafted around National Education Policy (NEP 2020), National Curriculum Framework (NCF 2023), and NCERT guidelines, integrating activity-based pedagogy, Higher Order Thinking Skills (HOTS), and holistic assessments.',
  },
  {
    question: 'How can schools and booksellers download series catalogues and order forms?',
    answer:
      'Every series card in the Publications section includes a Download button providing direct PDF downloads for the Series Catalogue and 2027 Order Form, along with subject and class-level coverage details.',
  },
  {
    question: 'What is AI Genie and what digital learning tools are included?',
    answer:
      'AI Genie is Kwality Publications’ textbook-aligned AI academic assistant for chapter doubt resolution, lesson plans, MCQs, worksheets, and Teacher’s Manuals. The ecosystem also includes Video Lectures, Interactive E-Books, Animations, Test Paper Generator, Language Translator, Worksheets, and Teacher’s Manuals / E-Guides.',
  },
  {
    question: 'How can I become an authorized dealer, distributor, or school partner?',
    answer:
      'Distributors, wholesalers, retailers, booksellers, and schools can apply via the Become a Dealer or Enquiry page, or call our dealership desk directly at +91 90123 24445 or +91 99276 00607 for city-wise dealership availability.',
  },
  {
    question: 'Where is Kwality Publications located and do you supply across India?',
    answer:
      'Our headquarters is located at 254, GF, Vishwakarma Industrial Estate, Panchli Khurd, Baghpat Road, Meerut – 250002, Uttar Pradesh, India, with fast Pan-India dispatch supporting schools and book distributors nationwide.',
  },
  {
    question: 'How can schools request specimen copies or connect on WhatsApp?',
    answer:
      'Schools, principals, and booksellers can submit the online enquiry form on our website or message us directly on WhatsApp at +91 90123 24445 for specimen copies, 2027-28 book lists, and bulk order assistance.',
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
