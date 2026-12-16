export interface GalleryPhoto {
  id: string;
  baseName: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
}

export const RTSE_2019_PHOTOS: GalleryPhoto[] = [
  {
    id: 'rtse-1',
    baseName: 'rtse-2019-1',
    title: 'Cultural Performance at RTSE Ceremony',
    caption: 'Students performing on stage during the RTSE Result Ceremony 2019 in Rohtak.',
    alt: 'Students performing a group cultural dance on stage at RTSE Result Ceremony 2019, Rohtak',
    width: 1080,
    height: 853,
  },
  {
    id: 'rtse-2',
    baseName: 'rtse-2019-2',
    title: 'Leadership & Guests on Stage',
    caption: 'Institute leadership and guests gathered for the Rohtak Talent Search Exam 2019 ceremony.',
    alt: 'Educators and guests standing together on stage at the RTSE Result Ceremony 2019',
    width: 1080,
    height: 706,
  },
  {
    id: 'rtse-3',
    baseName: 'rtse-2019-3',
    title: 'Award Plaque Presentation',
    caption: 'Honouring contributors during the Rohtak Talent Search Exam 2019 felicitation.',
    alt: 'Presentation of a felicitation plaque during RTSE Result Ceremony 2019 in Rohtak',
    width: 1080,
    height: 1080,
  },
  {
    id: 'rtse-4',
    baseName: 'rtse-2019-4',
    title: 'Ceremony Felicitation Moment',
    caption: 'Recognizing academic excellence and community leadership at RTSE 2019.',
    alt: 'Memento presentation on stage during the Rohtak Talent Search Exam 2019 ceremony',
    width: 1080,
    height: 835,
  },
  {
    id: 'rtse-5',
    baseName: 'rtse-2019-5',
    title: 'Student Winner Honoured',
    caption: 'Student receiving certificate and trophy from the leadership panel at RTSE 2019.',
    alt: 'Young student receiving a trophy and merit certificate at RTSE Result Ceremony 2019',
    width: 1080,
    height: 637,
  },
  {
    id: 'rtse-6',
    baseName: 'rtse-2019-6',
    title: 'Traditional Cultural Showcase',
    caption: 'Students presenting traditional cultural attire and dance at the 2019 ceremony.',
    alt: 'Students performing traditional dance in colourful attire at RTSE Result Ceremony 2019',
    width: 1080,
    height: 720,
  },
  {
    id: 'rtse-7',
    baseName: 'rtse-2019-7',
    title: 'Stage Showcase at RTSE 2019',
    caption: 'Co-curricular celebration alongside academic awards at RTSE Result Ceremony 2019.',
    alt: 'Students performing on stage in front of the RTSE Result Ceremony 2019 banner',
    width: 1080,
    height: 720,
  },
];

export const MUKTA_RIMC_HIGHLIGHT = {
  studentName: 'Mukta',
  exam: 'Rashtriya Indian Military College (RIMC)',
  session: '2023 Session',
  headline: 'RIMC Selection — Mukta (2023 Session)',
  summary:
    'Honouring the RIMC selection of Mukta for the 2023 session—reflecting disciplined preparation for one of India’s most selective defence school entrances.',
  // TODO: Attach verified real photograph of Mukta supplied by Future Developer if desired
  photoTodo: 'TODO: Add verified real photo of Mukta (2023 RIMC session) when supplied.',
};
