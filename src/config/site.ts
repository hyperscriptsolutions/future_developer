export const SITE = {
  name: 'Future Developer – A School of Competition',
  shortName: 'Future Developer',
  tagline: 'A School of Competition',
  foundedYear: 2018,
  foundedLabel: 'April 2018',
  /**
   * Edit this single value whenever a new academic session opens.
   */
  admissionSession: '2027-28',
  url: 'https://futuredeveloper.co.in',
  address: {
    street: 'Site No. 5, Block B, Sector 34, Suncity',
    city: 'Rohtak',
    state: 'Haryana',
    country: 'India',
    full: 'Site No. 5, Block B, Sector 34, Suncity, Rohtak, Haryana',
    // TODO: Confirm exact postal PIN code for Sector 34 Suncity, Rohtak
    postalCode: '124001',
    // TODO: Verify exact campus latitude/longitude pin in Google Maps before launch
    geo: {
      latitude: 28.8878,
      longitude: 76.6277,
    },
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Future%20Developer%20Sector%2034%20Suncity%20Rohtak%20Haryana&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Site+No.+5+Block+B+Sector+34+Suncity+Rohtak+Haryana',
  },
  phones: [
    {
      display: '9254358809',
      e164: '+919254358809',
      tel: 'tel:+919254358809',
      label: 'Primary Admission Helpline',
    },
    {
      display: '9812358808',
      e164: '+919812358808',
      tel: 'tel:+919812358808',
      label: 'Counselling & Campus Desk',
    },
  ],
  email: 'Info.futuredeveloper@gmail.com',
  whatsappNumber: '919254358809',
  // TODO: Confirm exact opening hours with institute office
  openingHoursText: 'Mon – Sat: 8:00 AM – 6:00 PM (TODO: confirm exact hours)',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  leadership: {
    director: {
      name: 'Adv. Vinod Saharan',
      title: 'Director',
    },
    principal: {
      name: 'Mrs. Manisha Bhankar',
      title: 'Principal',
    },
  },
  socials: {
    facebook: 'https://www.facebook.com/futuredeveloperrohtak',
    instagram: 'https://www.instagram.com/future__developer',
    youtube: 'https://www.youtube.com/@FutureDeveloper20',
  },
  navLinks: [
    { label: 'Courses', href: '/courses/' },
    { label: 'Super-30', href: '/super-30/' },
    { label: 'Why us', href: '/#why-us' },
    { label: 'Gallery', href: '/gallery/rtse-result-ceremony-2019/' },
    { label: 'Contact', href: '/contact/' },
  ],
  footerQuickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Courses & Exams', href: '/courses/' },
    { label: 'Admission Form', href: '/admission/' },
    { label: 'Contact Us', href: '/contact/' },
  ],
  footerImportantLinks: [
    { label: 'Our Vision', href: '/about/vision/' },
    { label: 'Our Mission', href: '/about/mission/' },
    { label: "Director's Message", href: '/about/directors-message/' },
    { label: "Principal's Message", href: '/about/principal-message/' },
    { label: 'Registration for Super-30', href: '/super-30/' },
    { label: 'RTSE Result Ceremony 2019', href: '/gallery/rtse-result-ceremony-2019/' },
  ],
} as const;

export function buildWhatsAppUrl(
  customMessage = `Hello Future Developer Rohtak, I would like admission details for the ${SITE.admissionSession} session.`
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}
