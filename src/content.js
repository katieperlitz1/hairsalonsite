/**
 * Single source of editable site content.
 * Used by the app for display and by the edit panel for saving.
 */

export const defaultContent = {
  hero: {
    subheading: 'A+Co Salon Suites · Simsbury, CT',
    firstName: 'Dana',
    lastName: 'Carlson',
    copy: 'Soft, wearable hair that feels like you. Thoughtful cuts, modern color, and finishing details in a calm, private suite at A+Co Salon Suites.',
    ctaPrimary: 'Book an Appointment',
    ctaSecondary: 'View Services',
  },
  nav: {
    brandText: 'Dane and Hair · Suite 2',
    links: [
      { label: 'About', sectionId: 'about' },
      { label: 'Services', sectionId: 'services' },
      { label: 'Contact', sectionId: 'contact' },
    ],
    cta: 'Book an Appointment',
  },
  about: {
    heading: 'Meet Dana',
    paragraph: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tempus sapien imperdiet sollicitudin, velit erat posuere dui. Integer egestas venenatis metus, vitae interdum ipsum, in laoreet dolor pretium eu.',
    highlights: ['Blonding & dimension', 'Healthy, wearable color'],
  },
  services: {
    sectionTitle: 'Services & Pricing',
    footerNote: '*All pricing are starting points and may take multiple services to reach your desired result.',
    categories: {
      'Hair Styling': [
        { name: "Women's Haircut", price: '$85+' },
        { name: "Men's Haircut", price: '$50+' },
        { name: 'Blow Dry', price: '$60+' },
        { name: 'Curly Haircut', price: '$110+' },
        { name: "Children's", price: '$55+' },
        { name: 'Bang Trim', price: '$15+' },
      ],
      Color: [
        { name: 'Root Refresh', price: '$89+' },
        { name: 'Gloss', price: '$40+' },
        { name: 'Color Camo', price: '$51+' },
        { name: 'Base Bump', price: '$52+' },
        { name: 'Full Highlight', price: '$165' },
        { name: 'Partial Highlight', price: '$120+' },
        { name: 'Accent Highlight', price: '$80+' },
        { name: 'Balayage', price: '$180+' },
      ],
      Treatments: [
        { name: 'Masque', price: '$15+' },
        { name: 'Serum', price: '$15+' },
        { name: 'Demineralize', price: '$15+' },
        { name: 'Clarify', price: '$25+' },
        { name: 'Deep Conditioning', price: '$30+' },
        { name: 'Bonder', price: '$30+' },
      ],
      Waxing: [
        { name: 'Lip', price: '$15' },
        { name: 'Chin', price: '$15' },
        { name: 'Eyebrow', price: '$20' },
        { name: 'Full Face', price: '$35' },
      ],
    },
  },
  products: {
    sectionTitle: 'Favorite Products',
    items: [
      { name: 'Product name', note: 'Add a short note and your affiliate link.', url: '' },
      { name: 'Product name', note: 'Add a short note and your affiliate link.', url: '' },
      { name: 'Product name', note: 'Add a short note and your affiliate link.', url: '' },
    ],
  },
  contact: {
    sectionSubtitle: 'Contact & Hours',
    sectionTitle: 'Ready when you are to love your hair.',
    contactLabel: 'Direct Contact',
    contactTitle: 'Book with Dana',
    contactIntro: 'For appointments, questions about services, or to discuss your hair goals before booking, reach out directly using the details below.',
    phone: '(860) 306-7666',
    phoneRaw: '8603067666',
    email: 'DaneandHair@gmail.com',
    locationName: 'A+Co Salon Suites',
    locationStreet: '2 Gordon Street, Suite 2',
    locationCity: 'Simsbury, CT 06070',
    hoursLabel: 'Hours',
    hoursTitle: 'Suite Schedule',
    hoursRows: [
      { day: 'Tue · Wed', time: '8:45am – 5:00pm' },
      { day: 'Thu', time: '12:00pm – 8:00pm' },
      { day: 'Fri', time: '8:45am – 1:45pm' },
      { day: 'Sat · Sun · Mon', time: 'Closed' },
    ],
    helperParagraph: "If you're unsure which services to book or need help building a maintenance plan, feel free to call or email before scheduling so we can choose the right services for your hair.",
  },
  footer: {
    copyright: 'Dane and Hair · Suite 2 · Dana Carlson.',
    linkTop: 'Back to top',
    linkServices: 'View services',
  },
};

/** Deep clone for edit form state */
export function cloneContent(content) {
  return JSON.parse(JSON.stringify(content));
}
