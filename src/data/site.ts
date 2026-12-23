import type { ImageMetadata } from 'astro';
import harrisImg from '../assets/trellis/AboutMe_1200x800-1024x683-1-e1744836402914-150x150.jpg';
import randyImg from '../assets/trellis/download-2-150x150.jpeg';
import loganImg from '../assets/trellis/Logans-Headshot-square-150x150.jpg';
import garyImg from '../assets/trellis/LinkedIn-150x150.jpg';
import nickImg from '../assets/trellis/1517342432611-150x150.jpeg';
import lauraImg from '../assets/trellis/Screen-Shot-2021-08-09-at-11.18.14-AM-150x150.png';
import edImg from '../assets/trellis/1517024113237-150x150.jpeg';

export const SITE = {
  name: 'Trellis Marketing',
  shortName: 'Trellis',
  url: 'https://trellismktg.com',
  tagline: 'SEO & Digital Marketing Agency Based In New Orleans',
  description:
    'Trellis is a digital marketing agency in New Orleans focused on helping small businesses through SEO, web design, and advertising.',
  address: {
    street: '2344 S Miro St',
    city: 'New Orleans',
    region: 'LA',
    postalCode: '70125',
    country: 'US',
    full: '2344 S Miro St, New Orleans, LA 70125',
    mapsUrl: 'https://www.google.com/maps/dir//2344+S+Miro+St,+New+Orleans,+LA+70125/',
  },
  phone: '(504) 217-7001',
  phoneHref: 'tel:+15042177001',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/brooksmanleyseo/', icon: 'facebook' as const },
    { name: 'YouTube', href: 'https://www.youtube.com/@brooksmanleyseo', icon: 'youtube' as const },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/trellismarketing/', icon: 'linkedin' as const },
    { name: 'Instagram', href: 'https://www.instagram.com/trellismktg/', icon: 'instagram' as const },
  ],
  areaServed: [
    'New Orleans',
    'Mandeville',
    'Metairie',
    'Covington',
    'Madisonville',
    'St. Tammany Parish',
    'Louisiana',
  ],
  // Optional video ID (e.g. YouTube ID) for the homepage "Play Video" modal
  introVideoYoutubeId: '',
} as const;

export const NAV_ITEMS = [
  { label: 'About', href: '/about/' },
  {
    label: 'Services',
    children: [
      { label: 'SEO', href: '/seo/', desc: 'Local & organic search campaigns that drive qualified leads.' },
      { label: 'Web Design', href: '/web-design/', desc: 'Fast, story-first websites built to convert visitors.' },
      { label: 'PPC Ads', href: '/ppc-ads/', desc: 'Google & Meta ad campaigns managed for real ROI.' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Blog', href: '/blog/', desc: 'Practical insights on SEO, web design, and digital growth.' },
      { label: 'Case Studies', href: '/our-case-studies/', desc: 'Real ranking and revenue wins for small businesses.' },
      { label: 'Algorithm Updates', href: '/google-algorithm-updates/', desc: 'History of Google updates & how Trellis handles them.' },
    ],
  },
  { label: 'Grant', href: '/trellis-grants/' },
] as const;

export const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'SEO', href: '/seo/' },
  { label: 'Web Design', href: '/web-design/' },
  { label: 'PPC Ads', href: '/ppc-ads/' },
  { label: 'Case Studies', href: '/our-case-studies/' },
  { label: 'Grant', href: '/trellis-grants/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Algorithm Updates', href: '/google-algorithm-updates/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
] as const;

export interface ClientTestimonial {
  quote: string;
  name: string;
  company: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const CLIENT_PERSPECTIVES: ClientTestimonial[] = [
  {
    quote:
      "I hired Trellis for SEO, and they got my site ranked nationwide for some valuable keywords. I am beyond pleased with the results and consider them an extension of my team. If you're considering Trellis and have any questions, ask for my contact info and I'll be happy to talk.",
    name: 'Harris Gubin',
    company: 'Franchise Coach Online',
    image: harrisImg,
    imageAlt: 'Harris Gubin, Franchise Coach Online',
  },
  {
    quote:
      'After working with the Trellis team over the past year, I can confidently say that Brooks and his firm have exceeded all of my expectations with the creation and redesign of our websites. I highly recommend his company.',
    name: 'Randy Durbin',
    company: 'GBP Direct',
    image: randyImg,
    imageAlt: 'Randy Durbin, GBP Direct',
  },
  {
    quote:
      "I can't say enough good things about Trellis Marketing and the work they did on my business website. They were professional, prompt, and responsive, which in the website world is so hard to find.",
    name: 'Logan Greenberg',
    company: 'Sunrise Law',
    image: loganImg,
    imageAlt: 'Logan Greenberg, Sunrise Law',
  },
  {
    quote:
      'Trellis exceeded all of my expectations. My rankings consistently improved and moved into the top 3 and have remained there. This has resulted in a significant increase in direct bookings on my website.',
    name: 'Gary Mendoza',
    company: '504 Real Estate Media',
    image: garyImg,
    imageAlt: 'Gary Mendoza, 504 Real Estate Media',
  },
  {
    quote:
      "Trellis has been an integral part of our website's (and business') growth. They clearly have a deep understanding of digital marketing... They are extremely responsive and have demonstrated excellent transparency and communication.",
    name: 'Nick Devita',
    company: 'Boathouse Ventures',
    image: nickImg,
    imageAlt: 'Nick Devita, Boathouse Ventures',
  },
  {
    quote:
      'Creating a website with Trellis was seamless. Their expertise and communication remove all confusion surrounding website creation and marketing. I told them what I had in mind and they delivered 110%.',
    name: 'Laura',
    company: 'Lark Design',
    image: lauraImg,
    imageAlt: 'Laura, Lark Design',
  },
  {
    quote:
      'I have worked with Brooks and the Trellis team for over two years... They first started by designing a website for my company from the ground up. They have a unique blend of skill from tasteful website design to data-driven SEO excellence.',
    name: 'Ed St. Amand',
    company: 'Good Shepherd Properties',
    image: edImg,
    imageAlt: 'Ed St. Amand, Good Shepherd Properties',
  },
];

export const TRUST_LOGOS = [
  { src: '/media/logos/logoipsum-342.svg', label: 'Partner brand 1' },
  { src: '/media/logos/logoipsum-413.svg', label: 'Partner brand 2' },
  { src: '/media/logos/logoipsum-337.svg', label: 'Partner brand 3' },
  { src: '/media/logos/logoipsum-323.svg', label: 'Partner brand 4' },
  { src: '/media/logos/logoipsum-336.svg', label: 'Partner brand 5' },
  { src: '/media/logos/logoipsum-283.svg', label: 'Partner brand 6' },
  { src: '/media/logos/logoipsum-344.svg', label: 'Partner brand 7' },
  { src: '/media/logos/logoipsum-284.svg', label: 'Partner brand 8' },
  { src: '/media/logos/logoipsum-325.svg', label: 'Partner brand 9' },
  { src: '/media/logos/logoipsum-280.svg', label: 'Partner brand 10' },
  { src: '/media/logos/logoipsum-334.svg', label: 'Partner brand 11' },
  { src: '/media/logos/logoipsum-291.svg', label: 'Partner brand 12' },
] as const;
