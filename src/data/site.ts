// One place for the names and facts used across pages, so they stay identical.
export const site = {
  name: 'RoamTrail',
  url: 'https://roamtrail.in',
  author: 'Logeshkumar Sivakumar',
  email: 'elogu2001@outlook.com',
  portfolio: 'https://logeshkumar-10.github.io/',
  releases: 'https://github.com/Logeshkumar-10/roamtrail-releases/releases',
};

// RoamTrail's own accounts: shown in the footer and on Contact, and named in the home page's structured data.
export const profiles = [
  ['https://www.youtube.com/@roamtrailapp', 'YouTube'],
  ['https://www.linkedin.com/company/roamtrailapp', 'LinkedIn'],
  ['https://www.instagram.com/roamtrailapp', 'Instagram'],
] as const;

// Address, name, icon.
export const productNav = [
  ['/overview/', 'Overview', 'info-circle'],
  ['/features/', 'Features', 'layout-grid'],
  ['/how-it-works/', 'How it works', 'route'],
  ['/use-cases/', 'Use cases', 'bulb'],
  ['/privacy-and-data/', 'Privacy and data', 'shield-lock'],
];

// Videos and Blog are added here when the first video or post exists.
export const resourcesNav = [
  ['/resources/', 'All resources', 'apps'],
  ['/docs/', 'Documentation', 'book'],
];

export const footerGroups = [
  ['Product', [['/overview/', 'Overview'], ['/features/', 'Features'], ['/how-it-works/', 'How it works'], ['/use-cases/', 'Use cases'], ['/download/', 'Download']]],
  ['Resources', [['/docs/', 'Documentation'], ['/docs/faq/', 'Questions and answers'], ['/docs/what-changed/', 'Release notes'], ['/credits/', 'Credits']]],
  ['Support', [['/support/', 'Support'], ['/contact/', 'Contact'], ['/feedback/', 'Feedback'], ['/about/', 'About']]],
  ['Legal', [['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms of Use'], ['/delete-data/', 'Delete your data']]],
] as const;

// Shown on our own pages. Change it when their text changes.
export const updated = '30 November 2026';
