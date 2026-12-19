import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Served by GitHub Pages at https://simsopheap.github.io/simplify_knowledge_base/
// When a custom domain is added: set url to it, baseUrl to '/', and add static/CNAME.
const config: Config = {
  title: 'Simplify Help',
  tagline: 'Learn Simplify step by step: set up, monthly tax, posting and Tax on Income.',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://simsopheap.github.io',
  baseUrl: '/simplify_knowledge_base/',
  trailingSlash: false,

  organizationName: 'Simsopheap',
  projectName: 'simplify_knowledge_base',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'km'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en'},
      km: {label: 'ខ្មែរ', htmlLang: 'km'},
    },
  },

  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Kantumruy+Pro:wght@400;500;600;700&display=swap',
      },
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
        },
        blog: {
          routeBasePath: 'whats-new',
          path: 'blog',
          blogTitle: "What's new in Simplify",
          blogDescription: 'New features and fixes in each Simplify release.',
          blogSidebarTitle: 'Releases',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          onInlineTags: 'ignore',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        indexBlog: true,
        docsRouteBasePath: 'docs',
        blogRouteBasePath: 'whats-new',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/logo.png',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Simplify Help',
      logo: {
        alt: 'Simplify',
        src: 'img/logo-192.png',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'guideSidebar', position: 'left', label: 'Guide'},
        {to: '/whats-new', label: "What's new", position: 'left'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Guide',
          items: [
            {label: 'Getting started', to: '/docs/getting-started'},
            {label: 'Monthly Tax', to: '/docs/monthly-tax'},
            {label: 'Prepare Posting', to: '/docs/prepare-posting'},
            {label: 'Tax on Income', to: '/docs/tax-on-income'},
          ],
        },
        {
          title: 'Help',
          items: [
            {label: 'FAQ', to: '/docs/faq'},
            {label: 'Glossary', to: '/docs/glossary'},
            {label: "What's new", to: '/whats-new'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Simplify`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
