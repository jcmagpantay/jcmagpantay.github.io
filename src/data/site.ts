// Identity, navigation and profile links.
// Any value still written as `[..._PLACEHOLDER]` shows as unlinked text in
// `npm run dev` and is left off the built site. List them: npm run placeholders
export const site = {
  name: 'John Michael Magpantay',
  // As it appears in author lists, where it is set in bold.
  authorName: 'John Michael C. Magpantay',
  role: ['CS Senior, UP Los Baños', 'ML Researcher, MALAIA Lab'],
  description:
    'Computer Science senior and machine learning researcher at UP Los Baños working on reinforcement learning and AI for scientific discovery.',
  year: 2027,
};

export const links = {
  // Put the file at public/cv.pdf and set this to '/cv.pdf'.
  cv: '[CV_PDF_PLACEHOLDER]',
  email: 'mailto:magpantay.jmc@gmail.com',
  linkedin: 'https://linkedin.com/in/jm-magpantay/',
  github: 'https://github.com/jcmagpantay',
  scholar: 'https://scholar.google.com/citations?user=xWtLhPAAAAAJ&hl=en',
  openreview: 'https://openreview.net/profile?id=%7EJohn_Michael_C._Magpantay1',
};

// `from` is the narrowest layout that shows the item; the sidebar shows them all.
export const nav = [
  { label: 'About', href: '/#about', from: 'desktop' },
  { label: 'News', href: '/#news', from: 'desktop' },
  { label: 'Research', href: '/#research', from: 'phone' },
  { label: 'Experience', href: '/#experience', from: 'tablet' },
  { label: 'Projects', href: '/#projects', from: 'tablet' },
  { label: 'Education', href: '/#education', from: 'desktop' },
  { label: 'CV', href: links.cv, from: 'phone' },
];

export const profiles = [
  { label: 'Email', href: links.email, icon: 'email' },
  { label: 'CV', href: links.cv, icon: 'cv' },
  { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin' },
  { label: 'GitHub', href: links.github, icon: 'github' },
  { label: 'Scholar', href: links.scholar, icon: 'scholar' },
  { label: 'OpenReview', href: links.openreview, icon: 'openreview' },
] as const;
