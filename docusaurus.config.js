// @ts-check
// `@type` JSDoc annotations allow IDEs and type-checking tools to autocomplete
/**
 * @typedef {import('@docusaurus/types').Config} Config
 */

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'An open-source guide to humanoid robot design, control, AI, and ethics',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://urusa24.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/Humanoid-Robotics-Book/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'urusa24', // Usually your GitHub org/user name.
  projectName: 'Humanoid-Robotics-Book', // Usually your repo name.
  deploymentBranch: 'gh-pages', // Branch that GitHub pages will deploy from

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/urusa24/Humanoid-Robotics-Book/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false, // Disable blog if not needed
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {
        debug: false,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/img/robot-icon.png',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/manifest.json', // Start URL for the app
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: '#2563eb',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-capable',
            content: 'yes',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-status-bar-style',
            content: '#2563eb',
          },
          {
            tagName: 'link',
            rel: 'apple-touch-icon',
            href: '/img/robot-icon.png',
          },
          {
            tagName: 'link',
            rel: 'mask-icon',
            href: '/img/robot-icon.svg',
            color: '#2563eb',
          },
          {
            tagName: 'meta',
            name: 'msapplication-TileImage',
            content: '/img/robot-icon.png',
          },
          {
            tagName: 'meta',
            name: 'msapplication-TileColor',
            content: '#2563eb',
          },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'Physical AI & Humanoid Robotics',
        logo: {
          alt: 'Humanoid Robotics Book Logo',
          src: 'img/logo.svg',  // Updated to use the correct logo path
          width: 32,
          height: 32,
        },
        items: [
          {
            type: 'dropdown',
            position: 'left',
            label: 'Modules',
            items: [
              {
                type: 'doc',
                label: 'Module 1: Foundations',
                docId: 'module-1-foundations/foundations-intro',
              },
              {
                type: 'doc',
                label: 'Module 2: Perception',
                docId: 'module-2-perception/perception-sensors',
              },
              {
                type: 'doc',
                label: 'Module 3: Locomotion',
                docId: 'module-3-locomotion/locomotion-principles',
              },
              {
                type: 'doc',
                label: 'Module 4: Intelligence',
                docId: 'module-4-intelligence/intelligence-ml',
              },
            ],
          },
          {
            href: 'https://github.com/urusa24/Humanoid-Robotics-Book',
            position: 'right',
            className: 'navbar-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Chapters',
            items: [
              {
                label: 'Introduction',
                to: '/docs/intro',
              },
              {
                label: 'Module 1: Foundations',
                to: '/docs/module-1-foundations/foundations-intro',
              },
              {
                label: 'Module 2: Perception',
                to: '/docs/module-2-perception/perception-sensors',
              },
              {
                label: 'Module 3: Locomotion',
                to: '/docs/module-3-locomotion/locomotion-principles',
              },
              {
                label: 'Module 4: Intelligence',
                to: '/docs/module-4-intelligence/intelligence-ml',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/questions/tagged/humanoid-robotics',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/invite/humanoid-robotics',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/humanoidrobotics',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/urusa24/Humanoid-Robotics-Book',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Humanoid Robotics Book Contributors. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        defaultLanguage: 'markdown',
        additionalLanguages: ['python', 'cpp', 'rust', 'bash', 'json', 'yaml'],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 5,
      },
    }),
};

module.exports = config;