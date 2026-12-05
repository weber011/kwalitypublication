export interface DigitalSolution {
  number: string;
  slug: string;
  name: string;
  title: string;
  shortDescription: string;
  ctaLabel: string;
  featured?: boolean;
  introduction: string;
  whatItIs: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  keyFeatures: string[];
  studentBenefits: string[];
  teacherBenefits: string[];
  practicalUseCases: string[];
  capabilities?: string[];
  closingStatement?: string;
  availabilityNote: string;
  relatedSlugs: string[];
}

export const DIGITAL_SOLUTIONS: DigitalSolution[] = [
  {
    number: '01',
    slug: 'video-lectures',
    name: 'Video Lectures',
    title: 'Making Every Concept Clearer',
    shortDescription:
      'Our concept-based video lectures simplify complex topics through engaging visual explanations. They help students strengthen their understanding, revise lessons at their own pace and develop greater confidence in learning beyond the classroom.',
    ctaLabel: 'Explore Video Lectures',
    introduction:
      'Visual, concept-first explanations that extend classroom instruction into a clear, self-paced learning experience for students from Nursery to Class 8.',
    whatItIs:
      'Kwality Publications’ Video Lectures are structured, chapter-aligned audio-visual lessons created to complement our printed textbooks. Rather than simply reading text aloud, each lecture breaks down key ideas visually so learners grasp foundational concepts with confidence.',
    howItWorks: [
      {
        step: '01',
        title: 'Select Chapter & Topic',
        detail: 'Students or teachers choose the topic corresponding to the Kwality Publications textbook chapter.',
      },
      {
        step: '02',
        title: 'Watch Visual Explanation',
        detail: 'Concept-driven visual walkthroughs explain core ideas step by step in clear, student-friendly language.',
      },
      {
        step: '03',
        title: 'Revise at Your Own Pace',
        detail: 'Learners can pause, replay, and revisit challenging segments anytime to reinforce classroom learning.',
      },
    ],
    keyFeatures: [
      'Concept-based visual explanations aligned with textbook chapters',
      'Structured pacing suitable for school-level learners',
      'Supports both classroom smart-board projection and home revision',
      'Clear audio-visual presentation designed to reduce rote memorisation',
    ],
    studentBenefits: [
      'Clarifies difficult topics through visual storytelling and examples',
      'Enables self-paced revision before unit tests and exams',
      'Builds independent learning confidence beyond school hours',
    ],
    teacherBenefits: [
      'Serves as a ready visual aid during classroom instruction',
      'Helps introduce complex concepts quickly and consistently',
      'Supports remedial revision for students who need extra clarity',
    ],
    practicalUseCases: [
      'Classroom introduction of a new science or mathematics topic',
      'Home revision for students who missed a school day',
      'Parent-assisted learning at home with guided explanations',
    ],
    availabilityNote:
      'Video Lectures are provided as part of the Kwality Publications digital learning ecosystem for partner schools, educators, and book adopters.',
    relatedSlugs: ['animation', 'e-books', 'ai-genie'],
  },
  {
    number: '02',
    slug: 'e-books',
    name: 'E-Books',
    title: 'Learning Anytime, Anywhere',
    shortDescription:
      'Our E-Books provide convenient digital access to textbooks. Students and teachers can access academic content on compatible digital devices, making learning more accessible, flexible and convenient.',
    ctaLabel: 'View Details',
    introduction:
      'Interactive digital editions of Kwality Publications textbooks engineered for effortless reading, classroom display, and anytime study.',
    whatItIs:
      'Kwality Publications’ E-Books bring our printed Nursery to Class 8 books onto compatible digital devices—tablets, laptops, desktops, and classroom smart screens—ensuring that students and teachers always have reliable access to curriculum content.',
    howItWorks: [
      {
        step: '01',
        title: 'Access Compatible Device',
        detail: 'Open the digital textbook edition on a tablet, computer, or classroom interactive display.',
      },
      {
        step: '02',
        title: 'Navigate Chapters Easily',
        detail: 'Jump directly to lessons, exercises, and illustrations using clean digital navigation.',
      },
      {
        step: '03',
        title: 'Learn & Teach Flexibly',
        detail: 'Use alongside printed textbooks in class or during travel, homework, and revision sessions.',
      },
    ],
    keyFeatures: [
      'Convenient digital access mirroring Kwality Publications textbooks',
      'Crisp, legible typography and full-colour textbook illustrations',
      'Accessible on compatible tablets, laptops, and smart-classroom screens',
      'Ideal companion to printed English and Hindi medium books',
    ],
    studentBenefits: [
      'Study anytime without carrying heavy book bags everywhere',
      'Quick chapter navigation during revision and homework',
      'Clear zooming and screen readability on compatible devices',
    ],
    teacherBenefits: [
      'Project exact textbook pages on smart boards during lessons',
      'Conduct guided reading and exercise discussions seamlessly',
      'Prepare lesson notes quickly from any compatible device',
    ],
    practicalUseCases: [
      'Smart-classroom page projection during interactive teaching',
      'Homework reference and holiday revision on family tablets',
      'Seamless continuity during blended or remote learning days',
    ],
    availabilityNote:
      'E-Books are offered through Kwality Publications’ institutional and textbook-companion digital ecosystem.',
    relatedSlugs: ['video-lectures', 'worksheets', 'teachers-manuals'],
  },
  {
    number: '03',
    slug: 'test-paper-generator',
    name: 'Test Paper Generator',
    title: 'Smarter Assessment, Effortless Preparation',
    shortDescription:
      'The Test Paper Generator enables teachers to create customised question papers according to their academic requirements. It simplifies assessment preparation, saves valuable time and supports regular evaluation of students’ learning progress.',
    ctaLabel: 'Explore Features',
    introduction:
      'A dedicated assessment-building utility that empowers educators to compose tailored, syllabus-aligned question papers in minutes instead of hours.',
    whatItIs:
      'Designed specifically for busy teachers and academic coordinators, the Test Paper Generator turns chapter-wise curriculum content into structured assessments—covering unit tests, weekly quizzes, term exams, and practice tests.',
    howItWorks: [
      {
        step: '01',
        title: 'Choose Class, Subject & Chapters',
        detail: 'Select the relevant class, medium, and specific textbook chapters to include in the assessment.',
      },
      {
        step: '02',
        title: 'Customise Question Mix',
        detail: 'Pick question types, mark weightage, and assessment structure tailored to your school’s exam pattern.',
      },
      {
        step: '03',
        title: 'Generate & Evaluate',
        detail: 'Produce ready-to-use question papers consistently across sections while saving preparation time.',
      },
    ],
    keyFeatures: [
      'Customisable question papers aligned with Kwality Publications syllabus',
      'Supports regular class tests, periodic assessments, and term evaluations',
      'Reduces manual typing and formatting workload for teachers',
      'Encourages structured evaluation of student progress',
    ],
    studentBenefits: [
      'Regular, well-structured practice assessments build exam confidence',
      'Balanced question coverage across chapters reinforces thorough study',
      'Clear formatting makes question papers easy to read and attempt',
    ],
    teacherBenefits: [
      'Saves valuable hours otherwise spent drafting and formatting papers',
      'Allows effortless creation of multiple test sets for practice or re-testing',
      'Supports continuous formative and summative assessment tracking',
    ],
    practicalUseCases: [
      'Creating weekly Friday revision tests in primary and middle classes',
      'Preparing mid-term and annual examination papers aligned to taught chapters',
      'Generating extra practice papers for remedial or scholarship batches',
    ],
    availabilityNote:
      'Test Paper Generator access is made available to partner schools and educators adopting Kwality Publications textbooks.',
    relatedSlugs: ['worksheets', 'teachers-manuals', 'ai-genie'],
  },
  {
    number: '04',
    slug: 'ai-genie',
    name: 'AI Genie Chatbot',
    title: 'Your All-in-One AI-Powered Academic Assistant',
    shortDescription:
      'AI Genie is an intelligent, interactive AI-powered academic assistant designed to transform the way students learn and teachers teach. More than just a chatbot, it serves as a comprehensive academic companion that responds to book-related queries and assists with a wide range of educational tasks.',
    ctaLabel: 'Discover AI Genie',
    featured: true,
    introduction:
      'An intelligent, book-aligned academic companion engineered to support both student curiosity and teacher productivity across the Kwality Publications ecosystem.',
    whatItIs:
      'AI Genie is an interactive AI-powered academic assistant crafted specifically around school textbook learning. Rather than offering generic web answers, AI Genie helps students understand chapters clearly and empowers educators to prepare lesson plans, MCQs, worksheets, Teacher’s Manuals, and revision summaries effortlessly.',
    howItWorks: [
      {
        step: '01',
        title: 'Ask a Book or Chapter Query',
        detail: 'Students or teachers ask a concept question, request chapter summaries, or specify a teaching task.',
      },
      {
        step: '02',
        title: 'Context-Focused Academic Guidance',
        detail: 'AI Genie interprets the textbook context and delivers clear explanations, examples, or structured resources.',
      },
      {
        step: '03',
        title: 'Apply in Study or Classroom Teaching',
        detail: 'Learners resolve doubts instantly while teachers export MCQs, lesson plans, quizzes, and revision notes.',
      },
    ],
    capabilities: [
      'Ask questions related to textbooks and chapters.',
      'Understand chapters through simplified explanations.',
      'Resolve subject-related doubts.',
      'Generate customised lesson plans.',
      'Create Teacher’s Manuals and teaching resources.',
      'Generate Multiple Choice Questions (MCQs).',
      'Prepare chapter-wise questions and answers.',
      'Create worksheets, quizzes and practice exercises.',
      'Generate summaries and revision notes.',
      'Explore additional examples and classroom activities.',
      'Receive personalised academic assistance.',
    ],
    keyFeatures: [
      'Book-aware academic query resolution for students and educators',
      'Rapid generation of MCQs, chapter Q&A, worksheets, and revision notes',
      'Automated assistance for customised lesson plans and Teacher’s Manuals',
      'Additional classroom activity ideas and simplified topic breakdowns',
    ],
    studentBenefits: [
      'Instant doubt resolution while studying chapters at home',
      'Simplified explanations tailored to school-level comprehension',
      'Quick chapter summaries, practice quizzes, and extra examples before exams',
    ],
    teacherBenefits: [
      'Creates customised lesson plans and Teacher’s Manual support materials',
      'Generates chapter-wise MCQs, Q&A banks, and practice exercises rapidly',
      'Suggests engaging classroom activities to make lessons interactive',
    ],
    practicalUseCases: [
      'A student revising a science chapter and asking for a simpler explanation with examples',
      'A teacher preparing a 40-minute lesson plan plus a 10-question MCQ quiz in minutes',
      'Generating targeted revision notes and extra practice exercises before unit assessments',
    ],
    closingStatement:
      'From understanding a chapter to preparing comprehensive teaching resources, AI Genie opens up a world of learning possibilities for students and educators.',
    availabilityNote:
      'Note on Availability: AI Genie is part of Kwality Publications’ integrated digital learning ecosystem for adopting schools, educators, and students—it is not offered as an open, unauthenticated public live chatbot on this website. Contact our team to enquire about school access.',
    relatedSlugs: ['test-paper-generator', 'teachers-manuals', 'language-translator'],
  },
  {
    number: '05',
    slug: 'language-translator',
    name: 'Language Translator',
    title: 'Breaking Language Barriers in Education',
    shortDescription:
      'Our Language Translator helps learners understand academic content in a language they are more comfortable with. It supports multilingual learning, improves comprehension and makes education more inclusive and accessible.',
    ctaLabel: 'Learn More',
    introduction:
      'Making academic concepts accessible across languages so every learner can comprehend core ideas clearly without linguistic hurdles.',
    whatItIs:
      'India’s classrooms bring together students from diverse linguistic backgrounds. Kwality Publications’ Language Translator helps bridge comprehension gaps by enabling learners and parents to understand textbook concepts in a language they are comfortable with.',
    howItWorks: [
      {
        step: '01',
        title: 'Select Academic Content',
        detail: 'Identify the textbook passage, concept, or terminology that needs clearer language support.',
      },
      {
        step: '02',
        title: 'Translate for Comprehension',
        detail: 'View accurate, meaning-preserving translations in a comfortable regional or familiar language.',
      },
      {
        step: '03',
        title: 'Bridge Back to Textbook Fluency',
        detail: 'Once the core concept is understood, learners return to their English or Hindi medium text with confidence.',
      },
    ],
    keyFeatures: [
      'Supports inclusive, multilingual comprehension aligned with NEP 2020 vision',
      'Ideal companion for both English Medium and Hindi Medium learners',
      'Helps parents assist children with homework even across language differences',
      'Clarifies difficult vocabulary and subject terminology',
    ],
    studentBenefits: [
      'Removes fear of unfamiliar vocabulary when learning new subjects',
      'Deepens real conceptual understanding rather than surface memorisation',
      'Builds confidence in transitioning across bilingual classrooms',
    ],
    teacherBenefits: [
      'Helps explain tricky terms to multilingual classrooms quickly',
      'Supports inclusive instruction for students with varied home languages',
      'Encourages stronger parent-school academic engagement',
    ],
    practicalUseCases: [
      'Helping a first-generation English medium learner grasp a science definition',
      'Supporting parents at home who prefer Hindi or regional explanations while guiding homework',
      'Reinforcing bilingual vocabulary building across primary and middle classes',
    ],
    availabilityNote:
      'Language Translator is integrated within Kwality Publications’ digital learning ecosystem for partner institutions and learners.',
    relatedSlugs: ['ai-genie', 'e-books', 'video-lectures'],
  },
  {
    number: '06',
    slug: 'worksheets',
    name: 'Worksheets',
    title: 'Practise More. Understand Better.',
    shortDescription:
      'Our carefully designed worksheets reinforce classroom learning through additional exercises and practice activities. They encourage independent thinking, strengthen conceptual understanding and help students prepare effectively for assessments.',
    ctaLabel: 'Explore Worksheets',
    introduction:
      'Structured, chapter-aligned practice sheets that transform passive reading into active mastery and independent problem-solving.',
    whatItIs:
      'Kwality Publications’ Worksheets extend every textbook chapter with thoughtfully graded practice exercises, creative prompts, and reinforcement activities—helping learners consolidate what they learn in school.',
    howItWorks: [
      {
        step: '01',
        title: 'Complete Classroom Chapter',
        detail: 'After teaching a chapter, teachers assign the corresponding practice worksheet.',
      },
      {
        step: '02',
        title: 'Apply Through Varied Exercises',
        detail: 'Students solve skill-building activities designed to test comprehension and reasoning.',
      },
      {
        step: '03',
        title: 'Review & Strengthen Gaps',
        detail: 'Teachers and parents identify areas needing reinforcement well before formal exams.',
      },
    ],
    keyFeatures: [
      'Graded exercises matched to Nursery through Class 8 skill levels',
      'Promotes independent thinking and active recall',
      'Covers diverse activity formats beyond standard textbook back-exercises',
      'Ideal for classwork, homework, and holiday practice assignments',
    ],
    studentBenefits: [
      'Builds speed, accuracy, and confidence through meaningful practice',
      'Encourages independent problem-solving and critical thinking',
      'Prepares students smoothly for periodic school assessments',
    ],
    teacherBenefits: [
      'Ready-made reinforcement sheets eliminate manual worksheet drafting',
      'Makes classroom practice and homework tracking consistent',
      'Helps diagnose individual student understanding early',
    ],
    practicalUseCases: [
      'Daily post-chapter classwork practice in Primary and Middle classrooms',
      'Structured weekend or vacation practice packs for skill retention',
      'Targeted extra practice for concepts that need repetition',
    ],
    availabilityNote:
      'Worksheets are included as part of Kwality Publications’ school book and digital support ecosystem.',
    relatedSlugs: ['test-paper-generator', 'teachers-manuals', 'ai-genie'],
  },
  {
    number: '07',
    slug: 'teachers-manuals',
    name: "Teacher's Manuals / E-Guides",
    title: 'Empowering Teachers for Effective Teaching',
    shortDescription:
      'Our Teacher’s Manuals and E-Guides provide valuable academic support to educators. They assist teachers with lesson preparation, classroom instruction, exercise solutions and effective teaching strategies, making the teaching process more organised and efficient.',
    ctaLabel: 'View Details',
    introduction:
      'Comprehensive academic guides built to save preparation time, standardise classroom excellence, and support educators every single day.',
    whatItIs:
      'Teacher’s Manuals and E-Guides are structured educator handbooks aligned directly with Kwality Publications textbooks. They provide complete exercise solutions, lesson planning frameworks, teaching tips, and classroom activity prompts.',
    howItWorks: [
      {
        step: '01',
        title: 'Plan Lesson Objectives',
        detail: 'Review chapter learning outcomes, key vocabulary, and recommended period distribution before class.',
      },
      {
        step: '02',
        title: 'Deliver Guided Instruction',
        detail: 'Use suggested teaching strategies and classroom activities to keep students actively engaged.',
      },
      {
        step: '03',
        title: 'Reference Verified Solutions',
        detail: 'Access accurate textbook exercise solutions to ensure consistent checking and feedback.',
      },
    ],
    keyFeatures: [
      'Complete, accurate solutions to textbook exercises',
      'Structured lesson-preparation guidance and teaching strategies',
      'NEP 2020 & NCF 2023 activity-oriented classroom suggestions',
      'Available in convenient digital E-Guide format for quick access',
    ],
    studentBenefits: [
      'Uniform, high-clarity classroom instruction across all sections',
      'More engaging, activity-rich lessons led by well-supported teachers',
      'Accurate and timely feedback on textbook exercises',
    ],
    teacherBenefits: [
      'Dramatically reduces daily lesson planning and answer-key preparation time',
      'Supports new and experienced educators with proven pedagogical strategies',
      'Keeps academic delivery organised throughout the school term',
    ],
    practicalUseCases: [
      'Onboarding new faculty quickly to a school’s curriculum standards',
      'Coordinating uniform teaching quality across multiple class sections',
      'Fast verification of exercise solutions during notebook checking',
    ],
    availabilityNote:
      'Teacher’s Manuals and E-Guides are supplied to schools and educators using Kwality Publications textbooks.',
    relatedSlugs: ['test-paper-generator', 'ai-genie', 'worksheets'],
  },
  {
    number: '08',
    slug: 'animation',
    name: 'Animation',
    title: 'Bringing Learning to Life',
    shortDescription:
      'Our engaging animations transform academic concepts into captivating visual experiences. By making abstract ideas easier to understand, animations capture students’ attention, stimulate curiosity and help improve understanding and knowledge retention.',
    ctaLabel: 'Explore Animation',
    introduction:
      'Dynamic visual storytelling that turns abstract ideas and textbook lessons into memorable, curiosity-sparking experiences.',
    whatItIs:
      'Kwality Publications’ Animation resources bring stories, scientific processes, rhymes, and foundational concepts to life through colourful, age-appropriate motion graphics and educational storytelling.',
    howItWorks: [
      {
        step: '01',
        title: 'Play Chapter Animation',
        detail: 'Launch the visual module linked to a story, rhyme, or conceptual chapter.',
      },
      {
        step: '02',
        title: 'Visualise Abstract Ideas',
        detail: 'Watch characters, diagrams, and processes unfold visually for instant comprehension.',
      },
      {
        step: '03',
        title: 'Retain Through Engagement',
        detail: 'Multi-sensory audio-visual learning strengthens memory retention and classroom participation.',
      },
    ],
    keyFeatures: [
      'Captivating visual storytelling tailored for school-age learners',
      'Simplifies abstract concepts across early learning and core subjects',
      'Stimulates classroom curiosity, attention, and discussion',
      'Seamless fit for smart boards and digital learning setups',
    ],
    studentBenefits: [
      'Makes learning joyful, memorable, and stress-free',
      'Helps visual learners grasp concepts faster and retain them longer',
      'Sparks natural curiosity and enthusiasm for classroom topics',
    ],
    teacherBenefits: [
      'Captures student attention effortlessly at the start of a lesson',
      'Illustrates dynamic processes that static blackboard drawings cannot show',
      'Creates lively, interactive classroom conversations',
    ],
    practicalUseCases: [
      'Interactive storytelling and rhyme sessions in Nursery and Kindergarten',
      'Visualising science cycles, geography, or moral stories in Primary classes',
      'Smart-class engagement sessions that boost participation',
    ],
    availabilityNote:
      'Educational Animations are provided as part of the Kwality Publications digital learning suite for partner schools.',
    relatedSlugs: ['video-lectures', 'e-books', 'worksheets'],
  },
];

export function getDigitalSolutionBySlug(slug: string): DigitalSolution | undefined {
  return DIGITAL_SOLUTIONS.find((item) => item.slug === slug);
}
