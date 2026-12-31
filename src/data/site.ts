// One place for the names and facts used across pages, so they stay identical.
export const site = {
  name: 'RoamTrail',
  url: 'https://roamtrail.in',
  author: 'Logeshkumar Sivakumar',
  email: 'elogu2001@outlook.com',
  portfolio: 'https://logeshkumar.roamtrail.in/',
};

// Google Analytics measurement ID. It is public by design: every page that uses it shows it.
export const analyticsId = 'G-DL2C1YTVF0';

// The Google Play listing. `source` says which part of the site was tapped: Play Console shows it as "UTM source".
export const play = (source: 'header' | 'home_top' | 'home_end' | 'footer' | 'explore' | 'videos' | 'beta') =>
  `https://play.google.com/store/apps/details?id=com.logesh.roamtrail&utm_source=site_${source}&utm_campaign=roamtrail_site`;

// The creator's site, tagged with the part of this site that was tapped.
export const creator = (place: 'home_creator' | 'footer' | 'byline' | 'about') =>
  `${site.portfolio}?utm_source=roamtrail_site&utm_medium=referral&utm_campaign=creator_profile&utm_content=${place}`;

// RoamTrail's own accounts: shown in the footer and on Contact, and named in the home page's structured data.
export const profiles = [
  ['https://www.youtube.com/@roamtrailapp', 'YouTube'],
  ['https://www.linkedin.com/company/roamtrailapp', 'LinkedIn'],
  ['https://www.instagram.com/roamtrailapp', 'Instagram'],
] as const;
// A link to one of them, tagged with the part of the site that was tapped. Structured data keeps the plain address.
export const social = (href: string, place: 'footer' | 'contact') =>
  `${href}?utm_source=roamtrail_site&utm_medium=referral&utm_campaign=social_profile&utm_content=${place}`;

// Search titles name the app once, and leave it out when the title would be cut.
export const branded = (title: string) => (title.includes('RoamTrail') || title.length > 48 ? title : `${title} | RoamTrail`);

// Who publishes the site, for structured data.
export const publisher = {
  '@type': 'Organization',
  '@id': `${site.url}/#publisher`,
  name: site.name,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: `${site.url}/apple-touch-icon.png` },
  sameAs: profiles.map(([href]) => href),
};
export const author = { '@type': 'Person', name: site.author, url: site.portfolio };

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
  ['Product', [['/overview/', 'Overview'], ['/features/', 'Features'], ['/how-it-works/', 'How it works'], ['/use-cases/', 'Use cases']]],
  ['Resources', [['/docs/', 'Documentation'], ['/docs/faq/', 'Questions and answers'], ['/docs/what-changed/', 'Release notes'], ['/credits/', 'Credits']]],
  ['Support', [['/support/', 'Support'], ['/contact/', 'Contact'], ['/feedback/', 'Feedback'], ['/about/', 'About']]],
  ['Legal', [['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms of Use'], ['/delete-data/', 'Delete your data'], ['/website-privacy/', 'Website analytics']]],
] as const;
