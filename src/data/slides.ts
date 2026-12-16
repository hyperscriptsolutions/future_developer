export interface HeroSlide {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  description: string;
  chips: [string, string, string];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  imageBase: string;
  alt: string;
  isPlaceholderImage: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-school-to-officer',
    tabLabel: 'School to Officer',
    eyebrow: 'Foundation · SSB · NDA',
    headline: 'From Classroom Foundations to Officer Leadership',
    description:
      'Complete academic and defence preparation at Future Developer, Rohtak — guiding students from school foundations to Sainik School, RIMC and NDA.',
    chips: ['Foundation & Board', 'Sainik & RIMC', 'NDA + SSB'],
    primaryCta: { label: 'Apply for Admission', href: '/admission/' },
    secondaryCta: { label: 'Explore NDA Course', href: '/courses/nda/' },
    imageBase: 'hero-journey-banner',
    alt: 'Student journey from classroom studies to obstacle training and officer cadet parade at Future Developer, Rohtak',
    isPlaceholderImage: false,
  },
  {
    id: 'slide-jee-neet',
    tabLabel: 'IIT-JEE & NEET',
    eyebrow: 'Rohtak’s Competition Wing',
    headline: 'Crack IIT-JEE & NEET with Concept-First Coaching',
    description:
      'Small-batch Physics, Chemistry, Maths & Biology classes in Rohtak with daily doubt counters and NTA-pattern testing.',
    chips: ['Class 11–12 & Target', 'CBSE & HBSE Sync', 'Small Batches'],
    primaryCta: { label: 'Apply for Admission', href: '/admission/' },
    secondaryCta: { label: 'Explore IIT-JEE', href: '/courses/jee/' },
    imageBase: 'hero-1-jee-neet',
    alt: 'Students preparing for IIT-JEE and NEET at Future Developer coaching, Rohtak',
    isPlaceholderImage: true,
  },
  {
    id: 'slide-neet-medical',
    tabLabel: 'NEET UG',
    eyebrow: '720 Marks Medical Track',
    headline: 'Master NCERT Biology, Physics & Chemistry for NEET',
    description:
      'Line-by-line NCERT mastery, OMR mock tests and personal mentoring to build medical entrance accuracy.',
    chips: ['720 Marks Format', 'NCERT Mastery', 'OMR Test Series'],
    primaryCta: { label: 'Join NEET Batch', href: '/courses/neet/' },
    secondaryCta: { label: 'Book Counselling', href: '/contact/' },
    imageBase: 'hero-2-neet-bio',
    alt: 'Students studying biology models and medical concepts for NEET at Future Developer, Rohtak',
    isPlaceholderImage: true,
  },
  {
    id: 'slide-sainik-rimc',
    tabLabel: 'Sainik & RIMC',
    eyebrow: 'Class 4–9 Defence School Entry',
    headline: 'Build Early Cadets for Sainik School, RMS & RIMC',
    description:
      'Structured AISSEE (Class 6 & 9), RMS, JNV and RIMC (Class 8) coaching anchored in discipline and basics.',
    chips: ['AISSEE Class 6 & 9', 'RIMC Class 8', 'CCTV & GPS Campus'],
    primaryCta: { label: 'Explore Sainik & RMS', href: '/courses/sainik-school-rmsjnv/' },
    secondaryCta: { label: 'View RIMC Track', href: '/courses/rimc/' },
    imageBase: 'hero-3-sainik-rimc',
    alt: 'Young cadets preparing for Sainik School and RIMC entrance exams in Rohtak',
    isPlaceholderImage: true,
  },
  {
    id: 'slide-nda',
    tabLabel: 'NDA + SSB',
    eyebrow: '1800 Marks Officer Track',
    headline: 'Train for UPSC NDA Written & SSB Interview',
    description:
      'Complete Maths (300), GAT (600) and SSB Interview (900) preparation with personality & interview development.',
    chips: ['900 Written + 900 SSB', 'Held Twice a Year', 'Interview Skills'],
    primaryCta: { label: 'Explore NDA Course', href: '/courses/nda/' },
    secondaryCta: { label: 'Super-30 Batch', href: '/super-30/' },
    imageBase: 'hero-4-nda-defence',
    alt: 'Officer cadets marching on a training ground representing NDA preparation at Future Developer',
    isPlaceholderImage: true,
  },
  {
    id: 'slide-super30',
    tabLabel: 'Super-30',
    eyebrow: 'Focused 30-Seat Cohort',
    headline: 'Super-30 Scholarship Batch — Intensive Mentorship',
    description:
      'Selected 30 motivated learners receive structured test plans, one-on-one counselling and scholarship support.',
    chips: ['30 Focused Seats', 'Scholarship Exam', 'Personal Mentoring'],
    primaryCta: { label: 'Register for Super-30', href: '/super-30/' },
    secondaryCta: { label: 'Admission Form', href: '/admission/' },
    imageBase: 'hero-5-super30',
    alt: 'Students celebrating academic achievement with certificates and trophies for the Super-30 program',
    isPlaceholderImage: true,
  },
];
