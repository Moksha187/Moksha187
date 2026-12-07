import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Moksha 187',
  tagline: 'The universe of Artem Komorowski',
  favicon: 'img/favicon.png',

  url: 'https://moksha187.vercel.app',
  baseUrl: '/',
  organizationName: 'Moksha187',
  projectName: 'my-website',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de', 'pl', 'it'],
  },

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
          {to: '/contact', label: 'Contact', position: 'left'},
          {type: 'localeDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} Artem Komorowski.`,
      },
      prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula },
    }),
};

export default config;
