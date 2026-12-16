export interface ReviewItem {
  id: string;
  isPlaceholder: true; // TODO: Replace with verified parent/student reviews before launch
  reviewerName: string;
  role: string;
  courseTag: string;
  quote: string;
}

/**
 * TODO: All items below are clearly marked placeholder testimonials.
 * Replace with verified parent/student quotes (with permission) before publishing live.
 */
export const PLACEHOLDER_REVIEWS: ReviewItem[] = [
  {
    id: 'todo-review-1',
    isPlaceholder: true,
    reviewerName: 'Parent Review (TODO)',
    role: 'Placeholder — Replace with verified parent name',
    courseTag: 'Sainik School / Foundation',
    quote:
      '[TODO: Placeholder testimonial] Parents value the small batch sizes, weekly test feedback, and safe CCTV-monitored campus environment in Sector 34, Suncity, Rohtak.',
  },
  {
    id: 'todo-review-2',
    isPlaceholder: true,
    reviewerName: 'Student Review (TODO)',
    role: 'Placeholder — Replace with verified student name',
    courseTag: 'IIT-JEE / NEET Wing',
    quote:
      '[TODO: Placeholder testimonial] Dedicated doubt sessions and step-by-step concept clarity make it easier to balance board exams with competitive preparation.',
  },
  {
    id: 'todo-review-3',
    isPlaceholder: true,
    reviewerName: 'Parent Review (TODO)',
    role: 'Placeholder — Replace with verified parent name',
    courseTag: 'NDA / Defence Foundation',
    quote:
      '[TODO: Placeholder testimonial] Regular discipline, Maths & GAT test analysis, and personal counselling keep aspirants focused throughout the year.',
  },
  {
    id: 'todo-review-4',
    isPlaceholder: true,
    reviewerName: 'Parent Review (TODO)',
    role: 'Placeholder — Replace with verified parent name',
    courseTag: 'RIMC & School Wing',
    quote:
      '[TODO: Placeholder testimonial] Supportive teachers and a balanced mix of academics, library reading, and co-curricular activities help students grow with confidence.',
  },
];
