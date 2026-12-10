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
  shortDescription: string;
  subjectsCovered: string[];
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
    shortDescription:
      'Complete NEP & NCF aligned curriculum (Nursery–8) covering core subjects, Reasoning, Mental Maths, Lab Manuals & Bag Sets.',
    subjectsCovered: [
      'English Reader & Grammar',
      'Hindi & Vyakaran',
      'Mathematics & Mental Maths',
      'Progressive Science & Lab Manuals (6–8)',
      'Social Studies & EVS',
      'General Knowledge & Reasoning',
      'Computer & Moral Values',
      'Drawing (Creative & Artoonix), Rhymes & Nursery–UKG Bag Sets',
    ],
    description:
      'Decent is a complete Nursery to Class 8 English Medium curriculum series adhering to NEP & NCF, featuring Value-Based Assessment, Higher Order Thinking Skills (HOTS), Objective Assessments, and Teacher’s Help Books. It spans English Reader & Grammar, Hindi & Vyakaran, Mathematics & Mental Maths, Progressive Science, Social Studies, EVS, GK, Genius Reasoning, Computer.com, Moral Values, Conversation, Drawing (Creative Drawing & Artoonix Gallery), Science/Maths Lab Manuals (Classes 6–8), Hindi Version editions, and Olivia Green Park Nursery–UKG Bag Sets.',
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
    shortDescription:
      'NEP-aligned Nursery–8 school series spanning core subjects, Kids Quiz Reasoning, Mental Maths, Art & Kids Garden Bag Sets.',
    subjectsCovered: [
      'Aroma English & Grammar Spirit',
      'Hindi Pratibha & Komal Vani',
      'Maths Mania & Mental Maths',
      'Life Line Science & My Green Planet EVS',
      'Social Life Adventure & World of Wonders GK',
      'Kids Quiz Reasoning & Click ’n’ Fly Computer',
      'Gratitude Moral Values & Walk & Talk Conversation',
      'The Art Room / Amazing Drawing & Kids Garden Bag Sets',
    ],
    description:
      'Green Lamp is a complete Nursery to Class 8 NEP-aligned English Medium series featuring Value-Based & Objective Assessments, HOTS, Teacher’s Help Books, and Interactive/Animated CDs. Key titles include Aroma English, Hindi Pratibha, Maths Mania, Life Line Science, Social Life Adventure, World of Wonders GK, Click ’n’ Fly Computer, Kids Quiz Reasoning, Mental Maths, Gratitude Moral Values, Walk & Talk Conversation, My Green Planet EVS, Grammar Spirit, The Art Room & Amazing Drawing, Hindi Version books (1–5), and Kids Garden Bag Sets.',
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
    shortDescription:
      'NCF & NEP aligned Nursery–8 series with Star English, Maths Expert, Observative Science, Computer, Drawing & Bag Sets.',
    subjectsCovered: [
      'Star English Reader & One Way Grammar',
      'Hindi Hansini & Vyakaran Nidhi',
      'Maths Expert & Table Express',
      'Observative Science & EVS (Our Planet Our Environment)',
      'Social Studies & Our General Knowledge',
      'My Computer World & Practice Books',
      'The Path of Morality & The Conversation Train',
      'Magic of Crayons / Dreamworld Drawing & Bag Sets',
    ],
    description:
      'Red Rose is a Nursery to Class 8 NCF & NEP aligned English Medium curriculum focused on early learning, creative activities, and skill development. It includes Star English Reader, Hindi Hansini, Maths Expert, One Way English Grammar, Observative Science, Social Studies, Our General Knowledge, My Computer World, Our Planet Our Environment (EVS), The Path of Morality, The Conversation Train, Vyakaran Nidhi, Two-in-One Rhymes, Holiday Homework & Activity Books, Dreamworld & Magic of Crayons Drawing, and Red Rose Nursery–UKG Bag Sets.',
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
    shortDescription:
      'NEP 2020 & NCF 2023 Nursery–8 series with Web Support (Video Lectures, Flip Books, Worksheets) across all major subjects.',
    subjectsCovered: [
      'Achieve English Reader & Grammar Linkup',
      'Hindi Vandana & Vyakaran Manjari',
      'Maths King & Table Track',
      'Science Today & The Social World',
      'The Knowledge Kingdom (GK) & EVS',
      'Computer Chronicles & Practice Books',
      'Right & Bright Moral Values & Learn & Talk',
      'Drawing Dreams, Holiday Homework & Bag Sets',
    ],
    description:
      'Blue Heavens is an NEP 2020 & NCF 2023 aligned Nursery to Class 8 English Medium curriculum built around balanced learning, 21st-century skills, and web support (Video Lectures, Flip Books, Test Paper Generators, Worksheets, and Teacher’s Manuals). Titles include Achieve English Reader, Hindi Vandana, Grammar Linkup, Vyakaran Manjari, Maths King, Science Today, The Social World, The Knowledge Kingdom (GK), Computer Chronicles, Our Planet Our Home (EVS), Right & Bright Moral Values, Learn & Talk Conversation, Drawing Dreams, and Nursery–UKG Bag Sets.',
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
    shortDescription:
      'NEP-aligned Nursery–8 curriculum with Web Support, Teacher’s Manuals, Worksheets & Test Papers across core subjects.',
    subjectsCovered: [
      'New Gem’s English Reader & Grow Well Grammar',
      'Kayra Hindi Reader & Pratham Vyakaran',
      'Calculative Maths & Tales of Tables',
      'Demonstrative Science & The Earth & Planet (EVS)',
      'General Knowledge & Computer Intellect',
      'Learning Moral Values & Smart Talk Conversation',
      'Elina’s Wonderland Drawing & Computer Practice Books',
      'Kids Corner Writing, Rhymes & Excellent Bag Sets',
    ],
    description:
      'Excellent is a complete Nursery to Class 8 NEP-aligned English Medium series backed by Web Support, Teacher’s Manuals, Worksheets, Practical Activities, and Test Papers. It covers Kids Corner early-learning books, New Gem’s English Reader, Grow Well English Grammar, Kayra Hindi Reader, Pratham Hindi Vyakaran, Calculative Maths, Demonstrative Science, General Knowledge, Computer Intellect, The Earth & Planet (EVS), Learning Moral Values, Smart Talk Conversation, Elina’s Wonderland Drawing, and Excellent Bag Sets.',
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
    shortDescription:
      'QR-enabled NCERT, NCF & NEP Nursery–8 series featuring Computer with AI, Yoga Moral Values, Animations & Flip Books.',
    subjectsCovered: [
      'Flinto Buddy Early Learning & Phonics Buds (Nur–UKG)',
      'English Petals & Grammar Heights',
      'Vasant Hindi Pathmala & Rachnatmak Vyakaran',
      'Maths Trails & Pebbles of Science',
      'World Through Social Studies & Earth Roots (EVS)',
      'GK Ladder & Computer with AI (1–8)',
      'Valueway Moral Value & Yoga & Speak Up Buddy!',
      'Sketch Buds Drawing, Diaries & Computer Practice Books',
    ],
    description:
      'Flora — "From Little Buds To A Blooming Future" — is a complete Nursery to Class 8 NCERT, NCF & NEP 2020 aligned English Medium series with QR-linked Video Lectures, Animations, Flip Books, Worksheets, Test Paper Generator, and Teacher’s eGuide. It features Flinto Buddy Early Learning & Phonics Buds for Nursery–UKG, English Petals, Grammar Heights, Vasant Hindi Pathmala, Rachnatmak Hindi Vyakaran, Maths Trails, Pebbles of Science, World Through Social Studies, GK Ladder, Earth Roots (EVS), Computer with AI, Valueway Moral Value & Yoga, Speak Up Buddy! Conversation, and Sketch Buds Drawing.',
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
    shortDescription:
      'Nursery–8 curriculum covering Lighthouse English, MathEase, CurioScience, NetNinjas Computer, Yoga Values & Activity Books.',
    subjectsCovered: [
      'AlphaTales & Lighthouse English Reader',
      'The Grammar Bridge & SkillWrite Cursive',
      'Hindi Kiran & Vyakaran Deep',
      'MathEase (1–8) & Pre-Primary Numeracy',
      'CurioScience & Exploring Society (Social Studies)',
      'Factopedia GK, Earth Alive EVS & NetNinjas Computer',
      'Roots of Respect (Moral with Yoga) & Hello English!',
      'ArtVista Drawing, Activity/Practice Books & Zippy Bag Sets',
    ],
    description:
      'Zippy — "Books That Zip Into Young Minds" — is a Nursery to Class 8 English Medium curriculum spanning foundational skillbooks through Class 8 academics. Its titles include AlphaTales & Lighthouse English Reader, SkillWrite Cursive, The Grammar Bridge, Hindi Kiran & Vyakaran Deep, MathEase, CurioScience, Exploring Society, Factopedia GK, NetNinjas Computer World, Earth Alive EVS, Roots of Respect (Moral with Yoga), Hello English! Conversation, ArtVista Drawing, All-in-One Reading/Writing, Activity & Practice Books, and Zippy Garden Bag Sets.',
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
    shortDescription:
      'AI-Enabled Nursery–8 series with AI Genie Chatbot, 8 Smart Digital Features, Computers with AI, Yoga Values & Bag Sets.',
    subjectsCovered: [
      'Nursery, LKG & UKG Book Sets with Free Bags',
      'ReadSpark English Reader & Grammar Plus',
      'Kavyadhara Hindi & Vyakaran Kosh',
      'MathsLogix & Eureka! Science',
      'People, Places & Civics (Social Studies)',
      'Factastic! GK & Nature and Us (EVS)',
      'AiTastic! Computers with AI & ZenValues! (Moral + Yoga)',
      'Talk Time Conversations, My Art Studio & KP Diaries',
    ],
    description:
      'Skooby — "Open a Book, Unlock a Universe" — is an AI-Enabled Nursery to Class 8 English Medium series aligned with NCERT, NEP 2020 & NCF, powered by 8 smart digital features including AI Genie Chatbot, Video Lectures, Animations, Interactive E-Books, Language Translator, Test Paper Generator, Worksheets, and Teacher’s Manuals. Subjects span ReadSpark English, Grammar Plus, Kavyadhara Hindi, Vyakaran Kosh, MathsLogix, Eureka! Science, People, Places & Civics, Factastic! GK, Nature and Us EVS, ZenValues! Moral Values with Yoga, AiTastic! Computers with AI, Talk Time Conversations, and My Art Studio.',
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
    classGrade: 'Nursery, LKG & UKG',
    medium: 'English Medium',
    coverImage: '/assets/series/little-wings.jpeg',
    coverBg: '#000000',
    shortDescription:
      'Premium NCF & NEP early-learning series exclusively for Nursery, LKG & UKG with Bag Sets, Rhymes, Phonics & Activity Books.',
    subjectsCovered: [
      'My Awesome Alphabet & Pathway English (Pre-Primer / Primer)',
      'Akshar, Shabd & Swar Madhuri (Hindi)',
      'Start Up Maths, Trace & Write Numbers & Table Book',
      'Capital, Small & Cursive Writing + Hindi Sulekh',
      'Melodious Two-in-One Rhymes & Balgeet',
      'My Picture World & Cut & Paste Chart Book',
      'Colour Clouds Drawing & Holiday Homework',
      'Nursery (7 Books), LKG (8 Books) & UKG (9 Books) Bag Sets',
    ],
    description:
      'Little Wings is a dedicated Nursery, LKG & UKG premium pre-primary series aligned with NCF & NEP, focused on play-based, activity-driven foundational learning. It covers My Awesome Alphabet & Pathway English (Pre-Primer/Primer), Hindi Akshar/Shabd/Swar Madhuri & Lekhan, Trace & Write Numbers (1–50, 1–100) & Start Up Maths, English Writing & Cursive, Melodious Two-in-One Rhymes & Balgeet, My Picture World, Cut & Paste Chart Book, Colour Clouds Drawing, Holiday Homework, and complete Nursery/LKG/UKG Bag Sets.',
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
    shortDescription:
      'Hindi Medium school book series from Nursery to Class 8 (complete catalogue & title list coming soon).',
    subjectsCovered: [
      'Hindi & Hindi Vyakaran',
      'English Reader & Grammar',
      'Mathematics (Ganit)',
      'Science & Social Studies / EVS',
      'Nursery to Class 8 Curriculum',
    ],
    description:
      'Jyoti is part of Kwality Publications’ Hindi Medium school book portfolio for Nursery to Class 8, crafted in clear, accessible Hindi with engaging visuals and digital learning support. Detailed subject-wise catalogue and order form PDFs are coming soon.',
    supportingResources: DEFAULT_SERIES_RESOURCES,
  },
  {
    slug: 'mahima',
    title: 'Mahima',
    classGrade: 'Nursery to Class 8',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/mahima.jpeg',
    coverBg: '#3E4095',
    shortDescription:
      'NEP & NCF aligned Hindi Medium school book series for Nursery to Class 8 (catalogue & order form coming soon).',
    subjectsCovered: [
      'Hindi & Hindi Vyakaran',
      'English Reader & Grammar',
      'Mathematics (Ganit)',
      'Science & Social Studies / EVS',
      'Nursery to Class 8 Curriculum',
    ],
    description:
      'Mahima is part of Kwality Publications’ Hindi Medium portfolio from Nursery to Class 8, supporting structured classroom learning aligned with NEP 2020 and NCF 2023. Detailed catalogue and order form PDFs are coming soon.',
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
    shortDescription:
      'Complete NEP & NCF Hindi Medium curriculum (Nursery–8) covering Hindi, English (with Hindi translation), Maths, Science, Sanskrit & more.',
    subjectsCovered: [
      'Hindi Vatika & Hindi Vyakaran',
      'Active English Reader & English Reader (Hindi Anuvaad Sahit)',
      'Saral Ganit, Number Books & Table Book',
      'Saral Vigyan, Samaj & Paryavaran Adhyayan',
      'Saral & Saumya Sanskrit (1–8) & Computer Shiksha',
      'Naitik Shiksha, GK, English Grammar & Translation',
      'Drawing / Chitrakala, Grih Vigyan, Vanijya & Map Book (6–8)',
      'All-in-One Reading/Writing, Rhymes & Nursery–UKG Bag Sets',
    ],
    description:
      'Aastha ("सफलता की ओर") is a comprehensive NEP & NCF aligned Hindi Medium school book series from Nursery to Class 8. It includes Hindi Vatika & Vyakaran, Active English Reader & Hindi-translated English Readers, English Grammar & Beginners English Translation, Saral Ganit, Saral Vigyan, Saral Samaj & Paryavaran Adhyayan, Naitik Shiksha & GK, Computer Shiksha, Saral & Saumya Sanskrit, Drawing & Pustak Kala, Grih Vigyan, Bhaugolik Manchitrakan, Saral Vanijya, Naitik Khel & Sharirik Shiksha (6–8), plus Nursery–UKG Bag Sets.',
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
    shortDescription:
      'Complete Nursery–8 Hindi Medium series covering Hindi Darpan, Ganit Ek Mantra, Vigyan, Sanskrit, Computer, Commerce & Bag Sets.',
    subjectsCovered: [
      'Hindi Darpan & Vyakaran Parichay',
      'Me ’N’ Mine English, English Around Us & Translation',
      'Ganit Ek Mantra & Number Books',
      'Vigyan Ke Badhte Kadam & Sampoorna Samaj Evam Paryavaran',
      'Sanskrit Parichay & Vani (with Hindi Translation)',
      'Computer Today & Naitik Shiksha / GK',
      'Chitrakala, Pustak Kala, Grih Vigyan, Vanijya & Yoga (6–8)',
      'All-in-One Reading/Writing & Kanika Nursery–UKG Bag Sets',
    ],
    description:
      'Kanika is a complete Nursery to Class 8 Hindi Medium textbook series covering Hindi Darpan & Vyakaran Parichay, Me ’N’ Mine English & Hindi-translated English Around Us, New English Grammar & Art of English Translation, Ganit Ek Mantra, Vigyan Ke Badhte Kadam, Sampoorna Samaj Evam Paryavaran, Naitik Shiksha & GK, Sanskrit Parichay & Vani, Computer Today, Art & Craft, upper-primary (6–8) Chitrakala, Pustak Kala, Grih Vigyan, Bhaugolik Manchitrakan, Yoga & Vanijya, plus Nursery–UKG Bag Sets.',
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
    shortDescription:
      'Nursery–8 Hindi Medium curriculum covering Hindi Garima, Ganit World, Vigyan Ek Rahasya, Sanskrit Manthan, Computer Yug & Bag Sets.',
    subjectsCovered: [
      'Hindi Garima & Vyakaran Rachna',
      'New Way English Reader (Hindi Anuvaad) & Grammar',
      'Ganit World & Sampoorna Ganit',
      'Vigyan Ek Rahasya & Samajik Adhyayan',
      'Sanskrit Manthan (with Hindi Translation)',
      'Computer Yug & Naitik Shiksha / GK',
      'Drawing World & Kala Kunj (6–8)',
      'Writing, Rhymes & Tanya Nursery–UKG Bag Sets',
    ],
    description:
      'Tanya is a structured Nursery to Class 8 Hindi Medium series with Teacher’s Helpbooks covering Hindi Garima & Vyakaran Rachna, New Way English Reader (with Hindi translation) & Learning English Grammar, Ganit World, Vigyan Ek Rahasya, Samajik Adhyayan, Naitik Shiksha & GK, Sanskrit Manthan, Computer Yug, Drawing World & Kala Kunj (6–8), Picture Dictionary, Writing/Sulekh, Rhymes & Balgeet, and Tanya Nursery–UKG Bag Sets.',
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
    shortDescription:
      'Digital-supported Nursery–8 Hindi Medium series with Vedic Ganit, Vigyan Ki Duniya, Sanskrit Mala, Flip Books & Video Lectures.',
    subjectsCovered: [
      'Hindi Ki Bhumika & Meri Hindi Vyakaran',
      'English Reader (Hindi Anuvaad Sahit) & Grammar Champions',
      'Vedic Ganit & Number Books',
      'Vigyan Ki Duniya & Hamara Samaj Aur Paryavaran',
      'Sanskrit Mala (with Hindi Translation)',
      'Computer Ki Duniya & Naitik Shiksha / GK',
      'Time to Colour & Kala Ki Duniya (6–8)',
      'Digital Contents, Flip Books, Video Lectures & Vani Bag Sets',
    ],
    description:
      'Vani is a Nursery to Class 8 Hindi Medium series supported by Digital Contents, Flip Books, YouTube Video Lectures, Teacher’s Manuals, and Exam Papers. It spans Hindi Ki Bhumika & Meri Hindi Vyakaran, English Reader (with Hindi translation) & Grammar Champions, Vedic Ganit, Vigyan Ki Duniya, Hamara Samaj Aur Paryavaran, Naitik Shiksha & GK, Computer Ki Duniya, Sanskrit Mala, Time to Colour & Kala Ki Duniya (6–8), Picture Books, Rhymes, and Vani Nursery–UKG Bag Sets.',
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
    shortDescription:
      'Nursery–8 Hindi Medium series featuring Hindi Swaranjali, Ganit Ka Sansar, Rainbow English, Sanskrit Ganga & Art Paradise.',
    subjectsCovered: [
      'Hindi Swaranjali & Vyakaran Kunj',
      'Rainbow English Reader (Hindi Anuvaad) & Grammar Wings',
      'Ganit Ka Sansar & Table Champs',
      'Vigyan Aur Jagat Ke Rahasya & Hamara Samaj, Paryavaran Aur Virasat',
      'Sanskrit Ganga (with Hindi Translation)',
      'Computer Ki Rochak Duniya & Naitikta Evam Samanya Bodh',
      'My Art Paradise & Chitrakala (6–8)',
      'Teacher’s Manuals, Exam Papers & Neera Bag Sets',
    ],
    description:
      'Neera is a Nursery to Class 8 Hindi Medium school book series supported by Teacher’s Manuals and Exam Papers. Its subjects include Hindi Swaranjali & Vyakaran Kunj, Rainbow English Reader (with Hindi translation) & Grammar Wings, Ganit Ka Sansar, Vigyan Aur Jagat Ke Rahasya, Hamara Samaj, Paryavaran Aur Virasat, Naitikta Evam Samanya Bodh, Sanskrit Ganga, Computer Ki Rochak Duniya, My Art Paradise & Chitrakala (6–8), Rhymes, and Neera Nursery–UKG Bag Sets.',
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
    classGrade: 'Class 9 & Class 10',
    medium: 'Hindi Medium',
    coverImage: '/assets/series/surbhi.jpeg',
    coverBg: '#000000',
    shortDescription:
      'Secondary Classes 9 & 10 series covering English Grammar & Composition, Home Science, Physical Education & Yoga, and Fine Arts.',
    subjectsCovered: [
      'New Concepts of Grammar, Translation & Composition (Class 9 & 10)',
      'गृह विज्ञान / Home Science (Class 9 & 10)',
      'नैतिक खेल, शारीरिक शिक्षा एवं योग (Class 9 & 10)',
      'आलेखन / Alekhan Drawing (Class 9 & 10)',
      'मानव आकृति / Human Figure Drawing (Class 9)',
      'स्मृति चित्रण & प्राकृतिक दृश्य चित्रण (Class 10)',
    ],
    description:
      'Surbhi is a specialized High School (Classes 9 & 10) educational series featuring New Concepts of Grammar, Translation & Composition (Class 9 & 10), Home Science (गृह विज्ञान 9–10), Moral Sports, Physical Education & Yoga (नैतिक खेल, शारीरिक शिक्षा एवं योग 9–10), and Fine Arts titles including Alekhan (9–10), Human Figure Drawing / मानव आकृति (9), Memory Drawing / स्मृति चित्रण (10), and Landscape Drawing / प्राकृतिक दृश्य चित्रण (10).',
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
