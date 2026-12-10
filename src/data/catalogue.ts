export type CatalogueFilterKey =
  | 'all'
  | 'nursery'
  | 'pre-primary'
  | 'primary'
  | 'middle'
  | 'english'
  | 'hindi';

export interface CatalogueCategory {
  slug: string;
  title: string;
  stageLabel: string;
  classesCovered: string;
  coverImage: string;
  mediums: ('English Medium' | 'Hindi Medium')[];
  filterTags: CatalogueFilterKey[];
  shortDescription: string;
  detailedOverview: string;
  pedagogicalHighlights: string[];
  supportingResources: {
    name: string;
    slug: string;
  }[];
  whatsappSubject: string;
}

export interface SeriesDocument {
  url: string;
  fileName: string;
  sizeLabel: string;
}

export interface BookProduct {
  slug: string;
  title: string;
  classGrade: string;
  subject?: string;
  medium: 'English Medium' | 'Hindi Medium';
  coverImage: string;
  coverBg: string;
  tagline?: string;
  searchAliases?: string[];
  description?: string;
  cataloguePdf?: SeriesDocument;
  orderFormPdf?: SeriesDocument;
  supportingResources: {
    name: string;
    slug: string;
  }[];
}

const DEFAULT_SERIES_RESOURCES: { name: string; slug: string }[] = [
  { name: 'Video Lectures', slug: 'video-lectures' },
  { name: 'E-Books', slug: 'e-books' },
  { name: 'Worksheets', slug: 'worksheets' },
  { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
];

export const ENGLISH_MEDIUM_SERIES: BookProduct[] = [
  {
    slug: 'decent',
    title: 'Decent',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/decent.jpeg',
    coverBg: '#000000',
    description:
      'Decent is part of Kwality Publications’ English Medium school book portfolio, crafted for clear conceptual understanding, engaging practice exercises, and NEP 2020 & NCF 2023 aligned learning.',
    cataloguePdf: {
      url: '/assets/downloads/decent-catalogue-2027-28.pdf',
      fileName: 'Decent Catalogue 2027-28.pdf',
      sizeLabel: '6.3 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'green-lamp',
    title: 'Green Lamp',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/green-lamp.jpeg',
    coverBg: '#000000',
    searchAliases: ['Greenlamp'],
    description:
      'Green Lamp illuminates foundational and school-level English Medium learning with structured lessons, child-friendly presentation, and integrated digital support.',
    cataloguePdf: {
      url: '/assets/downloads/greenlamp-catalogue-2026-27.pdf',
      fileName: 'Greenlamp Catalogue 2026-27.pdf',
      sizeLabel: '5.9 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/greenlamp-order-form-2027.pdf',
      fileName: 'Greenlamp Order Form 2027.pdf',
      sizeLabel: '1.9 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'red-rose',
    title: 'Red Rose',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/red-rose.jpeg',
    coverBg: '#000000',
    description:
      'Red Rose brings vibrant illustrations, joyful exercises, and step-by-step academic clarity to English Medium classrooms from early years onward.',
    cataloguePdf: {
      url: '/assets/downloads/red-rose-catalogue-2027-28.pdf',
      fileName: 'Red Rose Catalogue 2027-28.pdf',
      sizeLabel: '4.5 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/red-rose-order-form-2027.pdf',
      fileName: 'Red Rose Order Form 2027.pdf',
      sizeLabel: '2.3 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'blue-heavens',
    title: 'Blue Heavens',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/blue-heavens.jpeg',
    coverBg: '#000000',
    description:
      'Blue Heavens is an English Medium educational series designed to broaden curiosity, strengthen core concepts, and support holistic student growth.',
    cataloguePdf: {
      url: '/assets/downloads/blue-heavens-catalogue-2027-28.pdf',
      fileName: 'Blue Heavens Catalogue 2027-28.pdf',
      sizeLabel: '41 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/blue-heavens-order-form-2027.pdf',
      fileName: 'Blue Heavens Order Form 2027.pdf',
      sizeLabel: '1.2 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'excellent',
    title: 'Excellent',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/excellent.jpeg',
    coverBg: '#000000',
    description:
      'Excellent empowers English Medium learners and educators with well-graded content, skill-building activities, and digital classroom companions.',
    cataloguePdf: {
      url: '/assets/downloads/excellent-catalogue-2027-28.pdf',
      fileName: 'Excellent Catalogue 2027-28.pdf',
      sizeLabel: '4.1 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/excellent-order-form-2027.pdf',
      fileName: 'Excellent Order Form 2027.pdf',
      sizeLabel: '1.9 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'flora',
    title: 'Flora',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/flora.jpeg',
    coverBg: '#F7F7F7',
    tagline: 'From Little Buds To A Blooming Future',
    searchAliases: ['Flora Zippy'],
    description:
      'Flora — "From Little Buds To A Blooming Future" — nurtures English Medium students with thoughtfully paced lessons, attractive visuals, and engaging activities.',
    cataloguePdf: {
      url: '/assets/downloads/flora-catalogue-2027-28.pdf',
      fileName: 'Flora Catalogue 2027-2028.pdf',
      sizeLabel: '96.2 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/flora-order-form-2027.pdf',
      fileName: 'Flora Order Form 2027.pdf',
      sizeLabel: '2 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'zippy',
    title: 'Zippy',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/zippy.jpeg',
    coverBg: '#F7F7F7',
    tagline: 'Books That Zip Into Young Minds',
    searchAliases: ['Flora Zippy'],
    description:
      'Zippy — "Books That Zip Into Young Minds" — delivers lively, engaging English Medium textbooks crafted to spark interest and joyful learning.',
    cataloguePdf: {
      url: '/assets/downloads/zippy-catalogue-2027-28.pdf',
      fileName: 'Zippy Catalogue 2027-28.pdf',
      sizeLabel: '109.5 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/zippy-order-form-2027.pdf',
      fileName: 'Zippy Order Form 2027.pdf',
      sizeLabel: '2.9 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'skooby',
    title: 'Skooby',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/skooby.jpeg',
    coverBg: '#2CB34A',
    tagline: 'Open a Book, Unlock a Universe',
    description:
      'Skooby — "Open a Book, Unlock a Universe" — invites English Medium learners into interactive reading, discovery, and concept mastery.',
    cataloguePdf: {
      url: '/assets/downloads/skooby-catalogue-2027-28.pdf',
      fileName: 'Skooby Catalogue 2027-28 English Medium Series.pdf',
      sizeLabel: '25.5 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/skooby-order-form-2027.pdf',
      fileName: 'Skooby Order Form 2027 New.pdf',
      sizeLabel: '2 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'little-wings',
    title: 'Little Wings',
    classGrade: 'Nursery to Class 8',
    medium: 'English Medium',
    coverImage: '/assets/series/little-wings.jpeg',
    coverBg: '#000000',
    description:
      'Little Wings supports English Medium learners with confident early foundations, playful visuals, and modern NEP 2020 & NCF 2023 aligned learning resources.',
    cataloguePdf: {
      url: '/assets/downloads/little-wings-catalogue-2027-28.pdf',
      fileName: 'Little Wings Catalogue 2027-28.pdf',
      sizeLabel: '3.9 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/little-wings-order-form-2027.pdf',
      fileName: 'Little Wings Order Form 2027.pdf',
      sizeLabel: '1.7 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
];

export const HINDI_MEDIUM_SERIES: BookProduct[] = [
  {
    slug: 'jyoti',
    title: 'Jyoti',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/jyoti.jpeg',
    coverBg: '#000000',
    description:
      'Jyoti is a trusted Hindi Medium book series from Kwality Publications, crafted in clear, accessible Hindi with engaging visuals and digital support.',
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'mahima',
    title: 'Mahima',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/mahima.jpeg',
    coverBg: '#3E4095',
    description:
      'Mahima enriches Hindi Medium school education with well-structured chapters, activity-based exercises, and NEP 2020 & NCF 2023 alignment.',
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'aastha',
    title: 'Aastha',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/aastha.jpeg',
    coverBg: '#000000',
    tagline: 'सफलता की ओर',
    description:
      'Aastha ("सफलता की ओर") guides Hindi Medium learners toward steady academic progress with lucid explanations and practice-driven exercises.',
    cataloguePdf: {
      url: '/assets/downloads/aastha-catalogue-2027-28.pdf',
      fileName: 'Aastha Catalogue 2027-28.pdf',
      sizeLabel: '5.4 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/aastha-order-form-2027.pdf',
      fileName: 'Aastha Order Form 2027.pdf',
      sizeLabel: '2.3 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'kanika',
    title: 'Kanika',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/kanika.jpeg',
    coverBg: '#000000',
    description:
      'Kanika offers vibrant Hindi Medium textbooks designed for joyful comprehension, strong language & subject fundamentals, and classroom engagement.',
    orderFormPdf: {
      url: '/assets/downloads/kanika-order-form-2027.pdf',
      fileName: 'Kanika Order Form 2027.pdf',
      sizeLabel: '2.3 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'tanya',
    title: 'Tanya',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/tanya.jpeg',
    coverBg: '#000000',
    description:
      'Tanya combines clear Hindi presentation, attractive artwork, and structured exercises to support Hindi Medium schools across India.',
    orderFormPdf: {
      url: '/assets/downloads/tanya-order-form-2027.pdf',
      fileName: 'Tanya Order Form 2027.pdf',
      sizeLabel: '1.1 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'vani',
    title: 'Vani',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/vani.jpeg',
    coverBg: '#000000',
    description:
      'Vani nurtures expressive learning and strong subject foundations in Hindi Medium classrooms, backed by digital learning companions.',
    cataloguePdf: {
      url: '/assets/downloads/vani-catalogue-2027-28.pdf',
      fileName: 'Vani Catalogue 2027-2028.pdf',
      sizeLabel: '138.6 MB',
    },
    orderFormPdf: {
      url: '/assets/downloads/vani-order-form-2027.pdf',
      fileName: 'Vani Order Form 2027.pdf',
      sizeLabel: '1.2 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'neera',
    title: 'Neera',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/neera.svg',
    coverBg: '#0F766E',
    description:
      'Neera is part of Kwality Publications’ Hindi Medium portfolio, offering clear, learner-friendly textbooks with supporting digital resources.',
    orderFormPdf: {
      url: '/assets/downloads/neera-order-form-2027.pdf',
      fileName: 'Neera Order Form 2027.pdf',
      sizeLabel: '1.1 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'surbhi',
    title: 'Surbhi',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/surbhi.jpeg',
    coverBg: '#000000',
    description:
      'Surbhi brings engaging Hindi Medium educational content, colorful presentation, and holistic learning exercises from Nursery to Class 8.',
    orderFormPdf: {
      url: '/assets/downloads/surbhi-order-form-2027.pdf',
      fileName: 'Surbhi Order Form 2027.pdf',
      sizeLabel: '1.7 MB',
    },
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
];

export const BOOK_PRODUCTS: BookProduct[] = [
  ...ENGLISH_MEDIUM_SERIES,
  ...HINDI_MEDIUM_SERIES,
];

export function getBookBySlug(slug: string): BookProduct | undefined {
  return BOOK_PRODUCTS.find((b) => b.slug === slug);
}

export const CATALOGUE_FILTERS: { key: CatalogueFilterKey; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'nursery', label: 'Nursery' },
  { key: 'pre-primary', label: 'Kindergarten / Pre-Primary' },
  { key: 'primary', label: 'Primary Classes' },
  { key: 'middle', label: 'Middle School' },
  { key: 'english', label: 'English Medium' },
  { key: 'hindi', label: 'Hindi Medium' },
];

export const CATALOGUE_CATEGORIES: CatalogueCategory[] = [
  {
    slug: 'nursery',
    title: 'Nursery',
    stageLabel: 'Early Childhood Foundation',
    classesCovered: 'Nursery',
    coverImage: '/assets/categories/nursery.jpg',
    mediums: ['English Medium', 'Hindi Medium'],
    filterTags: ['all', 'nursery', 'english', 'hindi'],
    shortDescription:
      'Joyful foundational learning books crafted with engaging illustrations and activity-based experiences for early learners.',
    detailedOverview:
      'Designed specifically for Nursery learners taking their very first steps into formal schooling. Our Nursery series nurtures curiosity, visual recognition, motor skills, and early communication through vibrant, age-appropriate illustrations and guided classroom activities aligned with NEP 2020 and NCF 2023 foundational principles.',
    pedagogicalHighlights: [
      'Aligned with NEP 2020 & NCF 2023 Foundational Stage approach',
      'Engaging, child-friendly illustrations that spark curiosity',
      'Activity-based learning exercises supporting early skill development',
      'Available in both English Medium and Hindi Medium',
    ],
    supportingResources: [
      { name: 'Animation', slug: 'animation' },
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'Worksheets', slug: 'worksheets' },
      { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
    ],
    whatsappSubject: 'Nursery Books (English & Hindi Medium)',
  },
  {
    slug: 'kindergarten-pre-primary',
    title: 'Kindergarten / Pre-Primary',
    stageLabel: 'Pre-Primary Learning Stage',
    classesCovered: 'Kindergarten / Pre-Primary (LKG & UKG)',
    coverImage: '/assets/categories/kindergarten.webp',
    mediums: ['English Medium', 'Hindi Medium'],
    filterTags: ['all', 'pre-primary', 'english', 'hindi'],
    shortDescription:
      'Structured pre-primary books building early literacy, numeracy, and creative confidence through playful, interactive learning.',
    detailedOverview:
      'Our Kindergarten and Pre-Primary range bridges playful discovery with structured school readiness. Thoughtfully illustrated pages and hands-on exercises help young learners develop reading readiness, number sense, observation, and expression in a supportive, joyful environment.',
    pedagogicalHighlights: [
      'Balanced transition from early play to structured classroom learning',
      'Strong focus on interactive, activity-based exercises',
      'Clear layout and captivating visuals for effortless comprehension',
      'Supported by digital learning tools and teacher resources',
    ],
    supportingResources: [
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'Animation', slug: 'animation' },
      { name: 'Worksheets', slug: 'worksheets' },
      { name: 'E-Books', slug: 'e-books' },
      { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
    ],
    whatsappSubject: 'Kindergarten / Pre-Primary Books (English & Hindi Medium)',
  },
  {
    slug: 'primary-classes',
    title: 'Primary Classes',
    stageLabel: 'Preparatory & Core School Stage',
    classesCovered: 'Class 1 to Class 5',
    coverImage: '/assets/categories/primary.webp',
    mediums: ['English Medium', 'Hindi Medium'],
    filterTags: ['all', 'primary', 'english', 'hindi'],
    shortDescription:
      'Comprehensive core-subject textbooks from Class 1 to Class 5 combining strong academic foundations with digital learning.',
    detailedOverview:
      'Spanning Classes 1 to 5, our Primary school publications cover major academic subjects with clarity, depth, and engaging design. Every textbook pairs print excellence with modern digital companions—helping students build conceptual clarity while equipping teachers with structured instructional and assessment tools.',
    pedagogicalHighlights: [
      'Comprehensive academic coverage across major primary school subjects',
      'Curriculum-focused content aligned with NEP 2020 & NCF 2023',
      'Concept-building activities, exercises, and engaging illustrations',
      'Complete digital ecosystem support including AI Genie and Test Paper Generator',
    ],
    supportingResources: [
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'E-Books', slug: 'e-books' },
      { name: 'AI Genie Chatbot', slug: 'ai-genie' },
      { name: 'Test Paper Generator', slug: 'test-paper-generator' },
      { name: 'Worksheets', slug: 'worksheets' },
      { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
    ],
    whatsappSubject: 'Primary Classes (Class 1 to 5) Books',
  },
  {
    slug: 'middle-school',
    title: 'Middle School',
    stageLabel: 'Middle Stage Academic Excellence',
    classesCovered: 'Class 6 to Class 8',
    coverImage: '/assets/categories/middle.jpg',
    mediums: ['English Medium', 'Hindi Medium'],
    filterTags: ['all', 'middle', 'english', 'hindi'],
    shortDescription:
      'Concept-rich textbooks for Classes 6 to 8 empowering deeper analytical thinking, assessment readiness, and digital revision.',
    detailedOverview:
      'Built for Classes 6 to 8, Kwality Publications’ Middle School catalogue strengthens analytical understanding and independent study habits. Integrated with concept-based video lectures, e-books, multilingual translation support, and AI Genie academic assistance, this range prepares learners for higher academic milestones.',
    pedagogicalHighlights: [
      'Structured academic content supporting deeper conceptual mastery',
      'Designed in alignment with modern educational frameworks',
      'Supported by chapter-wise digital revision and practice resources',
      'Ideal for both English Medium and Hindi Medium institutions',
    ],
    supportingResources: [
      { name: 'AI Genie Chatbot', slug: 'ai-genie' },
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'E-Books', slug: 'e-books' },
      { name: 'Test Paper Generator', slug: 'test-paper-generator' },
      { name: 'Language Translator', slug: 'language-translator' },
      { name: 'Worksheets', slug: 'worksheets' },
    ],
    whatsappSubject: 'Middle School (Class 6 to 8) Books',
  },
  {
    slug: 'english-medium',
    title: 'English Medium Range',
    stageLabel: 'Bilingual Portfolio — English Medium',
    classesCovered: 'Nursery to Class 8',
    coverImage: '/assets/categories/english-medium.jpg',
    mediums: ['English Medium'],
    filterTags: ['all', 'english'],
    shortDescription:
      'Complete English Medium curriculum portfolio from Nursery to Class 8 with integrated digital learning and teacher support.',
    detailedOverview:
      'Our complete English Medium portfolio serves schools, educators, and booksellers nationwide from Nursery through Class 8. Each series emphasizes lucid language, strong conceptual progression, attractive print production, and full access to Kwality Publications’ digital learning ecosystem.',
    pedagogicalHighlights: [
      'Complete academic progression from Nursery to Class 8',
      'Clear, learner-friendly English expression with engaging visuals',
      'Aligned with NEP 2020 and NCF 2023 educational standards',
      'Supported by E-Books, Video Lectures, Worksheets, and Teacher’s Manuals',
    ],
    supportingResources: [
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'E-Books', slug: 'e-books' },
      { name: 'AI Genie Chatbot', slug: 'ai-genie' },
      { name: 'Language Translator', slug: 'language-translator' },
      { name: 'Test Paper Generator', slug: 'test-paper-generator' },
    ],
    whatsappSubject: 'English Medium Books (Nursery to Class 8)',
  },
  {
    slug: 'hindi-medium',
    title: 'Hindi Medium Range',
    stageLabel: 'Bilingual Portfolio — Hindi Medium',
    classesCovered: 'Nursery to Class 8',
    coverImage: '/assets/categories/hindi-medium.webp',
    mediums: ['Hindi Medium'],
    filterTags: ['all', 'hindi'],
    shortDescription:
      'Thoughtfully authored Hindi Medium school books from Nursery to Class 8 combining strong pedagogy with modern digital tools.',
    detailedOverview:
      'Kwality Publications takes pride in empowering Hindi Medium schools and learners across India with high-quality textbooks from Nursery to Class 8. Crafted in clear, accurate Hindi with rich illustrations, activity-based exercises, and supportive digital learning resources, our Hindi Medium range delivers equal academic excellence.',
    pedagogicalHighlights: [
      'Complete Nursery to Class 8 coverage tailored for Hindi Medium schools',
      'Accurate, engaging Hindi terminology and accessible explanations',
      'Integrated with Language Translator and digital learning resources',
      'Reliable Pan-India supply for schools, distributors, and booksellers',
    ],
    supportingResources: [
      { name: 'Language Translator', slug: 'language-translator' },
      { name: 'Video Lectures', slug: 'video-lectures' },
      { name: 'E-Books', slug: 'e-books' },
      { name: 'Worksheets', slug: 'worksheets' },
      { name: "Teacher's Manuals / E-Guides", slug: 'teachers-manuals' },
    ],
    whatsappSubject: 'Hindi Medium Books (Nursery to Class 8)',
  },
];

export function getCategoryBySlug(slug: string): CatalogueCategory | undefined {
  return CATALOGUE_CATEGORIES.find((cat) => cat.slug === slug);
}
