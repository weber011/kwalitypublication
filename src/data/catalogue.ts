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

/**
 * Populated only when individual book cover images and verified metadata are supplied.
 * Currently empty per brand authenticity guidelines — do not add fabricated book names, prices, or ISBNs.
 */
export interface BookProduct {
  slug: string;
  title: string;
  classGrade: string;
  subject?: string;
  medium: 'English Medium' | 'Hindi Medium' | 'English & Hindi Medium';
  coverImage: string;
  description?: string;
  supportingResources: string[];
}

export const BOOK_PRODUCTS: BookProduct[] = [];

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
