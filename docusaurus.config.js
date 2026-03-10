// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Clément Dutriez',
  tagline: 'PhD Candidate in Computer Science — Energy Efficiency in B5G/6G IoT Networks',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://cafekrem.github.io',
  baseUrl: '/',

  organizationName: 'CafeKrem',
  projectName: 'cafekrem.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Clément Dutriez',
        logo: {
          alt: 'Clément Dutriez',
          src: 'img/logo.svg',
        },
        items: [
          {to: '/about', label: 'About', position: 'left'},
          {to: '/research', label: 'Research', position: 'left'},
          {to: '/publications', label: 'Publications', position: 'left'},
          {to: '/teaching', label: 'Teaching', position: 'left'},
          {to: '/about#certificates', label: 'Certificates', position: 'left'},
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            href: 'https://github.com/CafeKrem',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Navigate',
            items: [
              {label: 'About', to: '/about'},
              {label: 'Research', to: '/research'},
              {label: 'Publications', to: '/publications'},
              {label: 'Teaching', to: '/teaching'},
              {label: 'Certificates', to: '/about#certificates'},
            ],
          },
          {
            title: 'Connect',
            items: [
              {label: 'GitHub', href: 'https://github.com/CafeKrem'},
              {label: 'LinkedIn', href: 'https://linkedin.com/in/clément-dutriez'},
              {label: 'Email', href: 'mailto:clement.dutriez@univ-eiffel.fr'},
            ],
          },
          {
            title: 'More',
            items: [
              {label: 'Blog', to: '/blog'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Clément Dutriez. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
