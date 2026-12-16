export type CourseIconName =
  | 'atom'
  | 'stethoscope'
  | 'compass'
  | 'shield'
  | 'award'
  | 'jet';

export interface CourseItem {
  slug: string;
  title: string;
  shortTitle: string;
  classRange: string;
  icon: CourseIconName;
  seoTitle: string; // under 60 chars
  seoDescription: string; // under 155 chars
  shortDescription: string;
  bullets: [string, string, string];
  examFacts: {
    label: string;
    value: string;
    verifyNote: boolean;
  }[];
  highlights: string[];
  curriculumFocus: string[];
  studyApproach: string;
  faqSubset: { question: string; answer: string }[];
  whatsappMessage: string;
}

export const COURSES: CourseItem[] = [
  {
    slug: 'jee',
    title: 'IIT-JEE (Main + Advanced)',
    shortTitle: 'IIT-JEE',
    classRange: 'Class 11–12 & Droppers',
    icon: 'atom',
    seoTitle: 'IIT-JEE Coaching in Rohtak | Future Developer',
    seoDescription:
      'Structured IIT-JEE Main & Advanced coaching in Rohtak with experienced faculty, small batches, regular tests and doubt sessions.',
    shortDescription:
      'Concept-first Physics, Chemistry and Mathematics training for JEE Main and Advanced alongside CBSE and HBSE boards.',
    bullets: [
      'Deep Physics, Chemistry & Maths problem-solving',
      'Small batches with dedicated doubt counters',
      'Regular NTA-pattern test series & score analysis',
    ],
    examFacts: [
      {
        label: 'Subjects Covered',
        value: 'Physics, Chemistry & Mathematics',
        verifyNote: true,
      },
      {
        label: 'Exam Stages',
        value: 'JEE Main followed by JEE Advanced for IIT admissions',
        verifyNote: true,
      },
      {
        label: 'Board Alignment',
        value: 'Dual support for CBSE & HBSE Class 11–12',
        verifyNote: false,
      },
    ],
    highlights: [
      'Topic-by-topic concept building before advanced multi-concept problems',
      'Personal study plans mapped to each student’s strengths and weak areas',
      'Scheduled doubt-clearing sessions and post-test error reviews',
      'Integrated Class 11 & 12 board preparation in morning/evening shifts',
    ],
    curriculumFocus: [
      'Mechanics, Electrodynamics, Optics & Modern Physics',
      'Physical, Organic & Inorganic Chemistry',
      'Calculus, Coordinate Geometry, Algebra & Vectors',
    ],
    studyApproach:
      'Rather than rote memorisation, students master core derivations and multi-step numerical applications through graded worksheets, weekly tests, and one-on-one faculty guidance.',
    faqSubset: [
      {
        question: 'Can students prepare for CBSE or Haryana Board alongside IIT-JEE?',
        answer:
          'Yes. Our curriculum integrates Class 11 and 12 board syllabus topics with JEE Main and Advanced preparation in structured batches.',
      },
      {
        question: 'How are student doubts resolved after class?',
        answer:
          'Small batch sizes allow direct classroom interaction, supported by dedicated doubt sessions and individual test-paper analysis.',
      },
    ],
    whatsappMessage:
      'Hello Future Developer Rohtak, I want details for IIT-JEE (Main + Advanced) coaching.',
  },
  {
    slug: 'neet',
    title: 'NEET UG Coaching',
    shortTitle: 'NEET UG',
    classRange: 'Class 11–12 & Repeaters',
    icon: 'stethoscope',
    seoTitle: 'NEET Coaching in Rohtak | Future Developer',
    seoDescription:
      'Focused NEET UG coaching in Rohtak for Physics, Chemistry & Biology (720 marks) with NCERT mastery, small batches & mock tests.',
    shortDescription:
      'NCERT-anchored Physics, Chemistry and Biology coaching designed for accuracy, speed and confidence in NEET UG.',
    bullets: [
      'Complete 720-mark Physics, Chemistry & Biology prep',
      'Line-by-line NCERT Biology mastery & diagrams',
      'OMR mock tests with detailed performance tracking',
    ],
    examFacts: [
      {
        label: 'Total Marks',
        value: '720 Marks (NEET UG)',
        verifyNote: true,
      },
      {
        label: 'Core Subjects',
        value: 'Physics, Chemistry & Biology (Botany & Zoology)',
        verifyNote: true,
      },
      {
        label: 'Board Alignment',
        value: 'CBSE & HBSE Class 11–12 Biology stream support',
        verifyNote: false,
      },
    ],
    highlights: [
      'Experienced medical-entrance faculty focused on conceptual clarity',
      'NCERT line-by-line revision drills and diagram-based testing',
      'Regular OMR-based full-syllabus and part-syllabus mock tests',
      'Personal counselling to manage exam pressure and time accuracy',
    ],
    curriculumFocus: [
      'Human Physiology, Genetics, Ecology & Cell Biology',
      'Organic Mechanisms, Equilibrium & Coordination Chemistry',
      'Conceptual Physics numericals tailored for medical aspirants',
    ],
    studyApproach:
      'Students build high accuracy in Biology while strengthening numerical confidence in Physics and Chemistry through targeted practice sheets and frequent performance diagnostics.',
    faqSubset: [
      {
        question: 'What is the total marks pattern covered in NEET UG coaching?',
        answer:
          'Preparation is structured around the 720-mark NEET UG format covering Physics, Chemistry, and Biology (verify every year with the latest NTA notification).',
      },
      {
        question: 'Are repeaters / dropper batches available for NEET in Rohtak?',
        answer:
          'Yes, both Class 11–12 integrated batches and dedicated dropper/target guidance are offered. Contact our Rohtak office for current batch timings.',
      },
    ],
    whatsappMessage: 'Hello Future Developer Rohtak, I want details for NEET UG coaching.',
  },
  {
    slug: 'foundation',
    title: 'Foundation Class 6–10',
    shortTitle: 'Foundation 6–10',
    classRange: 'Class 6 to Class 10',
    icon: 'compass',
    seoTitle: 'Foundation Classes Rohtak (6–10) | Future Developer',
    seoDescription:
      'Early Foundation classes in Rohtak for Class 6–10 building strong Maths, Science & reasoning roots for JEE, NEET, NDA & Olympiads.',
    shortDescription:
      'Build rock-solid Science, Mathematics and analytical roots early so students transition smoothly into JEE, NEET, NDA or UPSC tracks.',
    bullets: [
      'School board excellence + Olympiad & NTSE base',
      'Logical reasoning, IQ & analytical skill growth',
      'Multiple-intelligence & child-psychology guided care',
    ],
    examFacts: [
      {
        label: 'Target Classes',
        value: 'Class 6, 7, 8, 9 & 10 (CBSE & HBSE)',
        verifyNote: false,
      },
      {
        label: 'Future Pathways',
        value: 'IIT-JEE, NEET UG, NDA, UPSC Foundation & Olympiads',
        verifyNote: false,
      },
      {
        label: 'Student Care',
        value: 'Small batches with CCTV & GPS campus security',
        verifyNote: false,
      },
    ],
    highlights: [
      'Bridges school academics with competitive logical thinking without overload',
      'Focuses on understanding fundamentals rather than cramming answers',
      'Personality development, communication and stage confidence activities',
      'Regular parent updates and individual academic counselling',
    ],
    curriculumFocus: [
      'NCERT Mathematics & Science mastery with higher-order thinking problems',
      'Mental Ability, Logical Reasoning & Quantitative Aptitude',
      'English grammar, comprehension & Olympiad problem practice',
    ],
    studyApproach:
      'Following a multiple-intelligence approach, trained educators nurture curiosity in young learners while systematically introducing competitive exam thinking and time management.',
    faqSubset: [
      {
        question: 'Does Foundation coaching help with regular school exams?',
        answer:
          'Yes. Strong fundamentals directly improve CBSE and Haryana Board school scores while preparing students early for future competitive exams.',
      },
      {
        question: 'Is there special support for students who need extra help in Maths or Science?',
        answer:
          'Yes, small batches and dedicated doubt sessions ensure students with weaker basics receive extra attention.',
      },
    ],
    whatsappMessage:
      'Hello Future Developer Rohtak, I want details for Foundation Class 6–10 coaching.',
  },
  {
    slug: 'sainik-school-rmsjnv',
    title: 'Sainik School / RMS / JNV',
    shortTitle: 'Sainik / RMS / JNV',
    classRange: 'Class 4 to Class 9',
    icon: 'shield',
    seoTitle: 'Sainik School Coaching in Rohtak | RMS & JNV',
    seoDescription:
      'Trusted Sainik School (AISSEE Class 6 & 9), RMS & Jawahar Navodaya Vidyalaya coaching in Rohtak with disciplined test practice.',
    shortDescription:
      'Focused preparation for All India Sainik Schools Entrance Exam (AISSEE), Rashtriya Military Schools (RMS) and Navodaya Vidyalaya (JNVST).',
    bullets: [
      'AISSEE Class 6 & Class 9 targeted preparation',
      'Daily Maths, Intelligence, GK & Language drills',
      'Disciplined routine & OMR speed-accuracy tests',
    ],
    examFacts: [
      {
        label: 'Sainik School (AISSEE)',
        value: 'Entry in Class 6 and Class 9',
        verifyNote: true,
      },
      {
        label: 'Other Covered Exams',
        value: 'Rashtriya Military Schools (RMS) & Navodaya Vidyalaya (JNV)',
        verifyNote: true,
      },
      {
        label: 'Core Test Areas',
        value: 'Mathematics, Intelligence/Reasoning, Language & GK',
        verifyNote: true,
      },
    ],
    highlights: [
      'Structured study material crafted to strengthen basic concepts first',
      'Weekly OMR mock exams modelled on AISSEE, RMS and JNV patterns',
      'Individual study plan aligned to each student’s target entry class',
      'Safe campus environment with CCTV & GPS monitoring for young learners',
    ],
    curriculumFocus: [
      'Arithmetic, Number System, Geometry & Mensuration speed drills',
      'Verbal & Non-Verbal Intelligence / Reasoning practice',
      'English/Hindi comprehension, grammar & General Knowledge',
    ],
    studyApproach:
      'Young aspirants practice core concepts step-by-step and build disciplined exam temperament through regular timed tests and supportive mentoring.',
    faqSubset: [
      {
        question: 'Which classes are eligible for Sainik School (AISSEE) coaching?',
        answer:
          'AISSEE admits students into Class 6 and Class 9 (verify exact age and eligibility dates every year in the official NTA AISSEE brochure).',
      },
      {
        question: 'Does this batch also cover RMS and JNV exams?',
        answer:
          'Yes, the syllabus overlaps closely and our module covers Sainik School, Rashtriya Military School (RMS), and Jawahar Navodaya Vidyalaya (JNV) requirements.',
      },
    ],
    whatsappMessage:
      'Hello Future Developer Rohtak, I want details for Sainik School / RMS / JNV coaching.',
  },
  {
    slug: 'rimc',
    title: 'RIMC Coaching',
    shortTitle: 'RIMC',
    classRange: 'Class 5–8 Aspirants (Class 8 Entry)',
    icon: 'award',
    seoTitle: 'RIMC Coaching in Rohtak (Class 8) | Future Developer',
    seoDescription:
      'Specialized RIMC coaching in Rohtak for Class 8 entry with descriptive Maths, English & GK mastery plus interview preparation.',
    shortDescription:
      'Rigorous written and viva-voce preparation for the prestigious Rashtriya Indian Military College (RIMC), Dehradun.',
    bullets: [
      'Targeted prep for RIMC Class 8 entry exam',
      'Subjective Maths & English writing precision',
      'General Knowledge & interview skill development',
    ],
    examFacts: [
      {
        label: 'Entry Class',
        value: 'Entry in Class 8 at RIMC Dehradun',
        verifyNote: true,
      },
      {
        label: 'Written Papers',
        value: 'Mathematics, English & General Knowledge',
        verifyNote: true,
      },
      {
        label: 'Selection Highlight',
        value: 'RIMC selection of Mukta (2023 session)',
        verifyNote: false,
      },
    ],
    highlights: [
      'Descriptive step-by-step answer writing practice required for RIMC papers',
      'Dedicated vocabulary, essay, letter and comprehension mastery in English',
      'Interview and personality development guidance for the viva-voce round',
      'Individual mentoring and continuous test-performance tracking',
    ],
    curriculumFocus: [
      'Descriptive RIMC Mathematics problem solving & presentation',
      'Advanced English composition, grammar & unseen passages',
      'Static & Current General Knowledge + Viva-Voce confidence',
    ],
    studyApproach:
      'Because RIMC demands descriptive excellence unlike purely objective tests, we train students to write crisp, logical, well-presented solutions and build poised interview communication.',
    faqSubset: [
      {
        question: 'Which class does RIMC admit students into?',
        answer:
          'RIMC admits cadets into Class 8 (verify exact age window and exam cycle dates every year in the official RIMC notification).',
      },
      {
        question: 'How is RIMC preparation different from Sainik School coaching?',
        answer:
          'RIMC includes descriptive Mathematics and English papers alongside GK and a viva-voce interview, requiring focused written presentation and interview training.',
      },
    ],
    whatsappMessage: 'Hello Future Developer Rohtak, I want details for RIMC Class 8 coaching.',
  },
  {
    slug: 'nda',
    title: 'NDA (Written + SSB)',
    shortTitle: 'NDA + SSB',
    classRange: 'Class 11–12 & Target',
    icon: 'jet',
    seoTitle: 'NDA Coaching in Rohtak (Written + SSB) | Future Developer',
    seoDescription:
      'Complete NDA coaching in Rohtak covering Maths (300), GAT (600) & SSB Interview (900) — 1800 marks total with disciplined mentoring.',
    shortDescription:
      'Comprehensive preparation for UPSC NDA & NA written exam (900 marks) and SSB interview personality assessment (900 marks).',
    bullets: [
      'Maths (300) + GAT (600) written exam mastery',
      'SSB Interview (900 marks) & officer-like qualities',
      'Held twice a year — structured test & doubt cycles',
    ],
    examFacts: [
      {
        label: 'Written Exam',
        value: 'Mathematics 300 marks + General Ability Test (GAT) 600 marks',
        verifyNote: true,
      },
      {
        label: 'SSB Interview',
        value: '900 marks (1800 total marks across Written + SSB)',
        verifyNote: true,
      },
      {
        label: 'Exam Frequency',
        value: 'Held twice a year (NDA I & NDA II)',
        verifyNote: true,
      },
    ],
    highlights: [
      'Complete coverage of UPSC NDA Mathematics, English, Science & General Studies',
      'Personality development, communication and interview-skills workshops',
      'Timed UPSC-level mock tests with negative-marking strategy',
      'Integrated Class 11–12 schooling + NDA preparation option',
    ],
    curriculumFocus: [
      'NDA Mathematics (Trigonometry, Calculus, Matrices, Probability & Vectors)',
      'GAT English, Physics, Chemistry, History, Polity & Current Affairs',
      'SSB Stage I/II readiness, group discussion & psychological clarity',
    ],
    studyApproach:
      'Combining UPSC-standard academic rigour with officer-like discipline, communication drills, and regular full-length mock tests.',
    faqSubset: [
      {
        question: 'What is the marks split for the NDA selection process?',
        answer:
          'The NDA written exam carries 900 marks (Mathematics 300 + General Ability Test 600) and the SSB Interview carries 900 marks, making 1800 marks in total. The exam is held twice a year (verify every year via UPSC notifications).',
      },
      {
        question: 'Can students join NDA coaching while in Class 11 or 12?',
        answer:
          'Yes, starting in Class 11 or 12 lets students build NDA Mathematics and GAT strength alongside board exams.',
      },
    ],
    whatsappMessage:
      'Hello Future Developer Rohtak, I want details for NDA (Written + SSB) coaching.',
  },
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return COURSES.find((c) => c.slug === slug);
}
