import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import tailwindPostcss from '@tailwindcss/postcss';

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

  // One name for saved settings (light/dark theme...) in both languages. By default (future.v4) the name comes from
  // the site address, and the Khmer site (/km/) has its own address, so switching language lost the theme.
  storage: {
    namespace: 'simplify-help',
  },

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
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Kantumruy+Pro:wght@100..700&display=swap',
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
          customCss: ['./src/css/custom.css', './src/css/sidebar.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Tailwind v4 through PostCSS (classes and theme in src/css/custom.css; no preflight).
    () => ({
      name: 'tailwind',
      configurePostCss(postcssOptions) {
        postcssOptions.plugins.push(tailwindPostcss());
        return postcssOptions;
      },
    }),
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
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
