import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Moksha 187',
  tagline: 'The universe of Artem Komorowski',
  favicon: 'img/favicon.png',

  url: 'https://moksha187.vercel.app',
  baseUrl: '/',
  organizationName: 'Moksha187',
  projectName: 'Moksha187.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de', 'pl', 'it'],
  },

  plugins: [
    [
      'docusaurus-plugin-cookie-consent',
      {
        title: 'Cookie Consent',
        description: 'We use only essential cookies to ensure the basic functionality of this website. We do not use analytics or advertising cookies.',
        links: [
          { label: 'Privacy Policy', href: '/privacy' },
          { label: 'Cookie Policy', href: '/cookies' },
        ],
        acceptAllText: 'Accept Essential Cookies',
        rejectAllText: 'Decline',
        preferencesText: 'Manage Preferences',
      },
    ],
  ],
  
  scripts: [
    {
      src: 'https://assets.mailerlite.com/js/universal.js',
      async: true,
    },
  ],

  presets: [
    [
      'classic',
      ({
        docs: { sidebarPath: './sidebars.js' },
        blog: { showReadingTime: true },
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig:
    ({
      metadata: [

        // Open Graph / Social Media Meta Tags
        { property: 'og:image', content: 'https://moksha187.vercel.app/img/og-preview.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:title', content: 'Moksha 187 - The Universe of Artem Komorowski' },
        { property: 'og:description', content: 'A ten-book mythological thriller series exploring the price of creation and the fine line between what is made and what is born.' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://moksha187.vercel.app/img/og-preview.jpg' },

        { name: 'keywords', content: 'Moksha 187, Artem Komorowski, sci-fi thriller, mythological thriller, cosmic horror, Sumerian mythology, book series, dark fantasy' },
        { name: 'author', content: 'Artem Komorowski' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Moksha 187' },
        {
          tagName: 'script',
          attributes: { type: 'application/ld+json' },
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BookSeries',
            name: 'Moksha 187',
            author: {
              '@type': 'Person',
              name: 'Artem Komorowski',
            },
            description: 'A ten-book mythological thriller series exploring the price of creation, the sterile bureaucracy of the afterlife, and the fine line between what is made and what is born.',
          }),
        },
      ],
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'MOKSHA 187',
        logo: { alt: 'Moksha 187', src: 'img/logo.png' },
        items: [
          {to: '/books', label: 'Books', position: 'left'},
          {to: '/about', label: 'Author', position: 'left'},
          {to: '/sample', label: 'Read Sample', position: 'left'},
          {to: '/press', label: 'Press Kit', position: 'left'},
          {to: '/contact', label: 'Contact', position: 'left'},
          {type: 'localeDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} Artem Komorowski.`,
      links: [
        {
          title: 'Legal',
          items: [
            { label: 'Privacy Policy', to: '/privacy' },
            { label: 'Cookie Policy', to: '/cookies' },
            { label: 'Terms of Service', to: '/terms' },
            { label: 'Press Kit', to: '/press' },
          ],
        },
      ],
      },
      prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    }),
};

export default config;
