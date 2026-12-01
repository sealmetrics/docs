import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Sealmetrics Docs',
  tagline: 'Privacy-first analytics documentation',
  favicon: 'img/favicon.png',

  url: 'https://docs.sealmetrics.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'rafa-sealmetrics',
  projectName: 'docs',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  future: { v4: true },

  // ```mermaid fences. Note: theme-mermaid renders in the browser, so the SVG
  // is not in the static HTML; the diagram source still reaches LLMs through
  // the .md mirrors and llms-full.txt, which keep the fence verbatim.
  markdown: { mermaid: true },
  themes: ['@docusaurus/theme-mermaid'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Site-wide meta + Organization/WebSite JSON-LD only.
  // SoftwareApplication is injected on the homepage only via src/pages or docs/index.mdx <Head>.
  headTags: [
    // Snippet and preview limits only — deliberately no `index, follow`.
    //
    // headTags is global: it lands on every page, including the ones
    // Docusaurus marks `unlisted`, which get their own
    // <meta name="robots" content="noindex, nofollow"> from the theme. Saying
    // `index, follow` here put two contradictory robots tags on those pages.
    // Crawlers resolve the conflict by taking the most restrictive directive,
    // so noindex won and nothing was actually mis-indexed — but the page was
    // telling them two different things.
    //
    // Dropping `index, follow` costs nothing: both are the default, and a page
    // with no noindex is indexable regardless. The max-* directives are what
    // this tag is really for, and they merge with noindex without conflict.
    //
    // Do not add `index, follow` back.
    {
      tagName: 'meta',
      attributes: {
        name: 'robots',
        content: 'max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        as: 'image',
        href: '/img/logo.svg',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'text/plain',
        href: 'https://docs.sealmetrics.com/llms.txt',
        title: 'LLM-friendly documentation index',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'text/plain',
        href: 'https://docs.sealmetrics.com/llms-full.txt',
        title: 'Full documentation content for LLMs',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://pixel-pre.sealmetrics.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://t.sealmetrics.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#00A47C',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'referrer',
        content: 'strict-origin-when-cross-origin',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        'http-equiv': 'Permissions-Policy',
        content:
          'geolocation=(), microphone=(), camera=(), payment=(), usb=(), magnetometer=(), accelerometer=(), gyroscope=()',
      },
    },
    // Production only. `docusaurus start` serves an eval-based dev bundle
    // (webpack's default devtool), and this policy has no 'unsafe-eval', so
    // every dev run threw `EvalError: Evaluating a string as JavaScript
    // violates the following CSP directive` — the stylesheet loaded, React
    // never booted, and the page rendered as a bare background. Adding
    // 'unsafe-eval' to the shipped policy would weaken the real site to fix a
    // local-only problem, so the tag is omitted in development instead.
    // `docusaurus build` sets NODE_ENV=production, so what ships is unchanged.
    ...(process.env.NODE_ENV === 'production'
      ? [
          {
            tagName: 'meta',
            attributes: {
              'http-equiv': 'Content-Security-Policy',
              content:
                "default-src 'self' https:; script-src 'self' 'unsafe-inline' https://pixel-pre.sealmetrics.com https://t.sealmetrics.com https://*.algolia.net https://*.algolianet.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data: https:; connect-src 'self' https: wss:; frame-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self' https://sealmetrics.com;",
            },
          },
        ]
      : []),
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://sealmetrics.com/#organization',
            name: 'Sealmetrics',
            url: 'https://sealmetrics.com',
            logo: {
              '@type': 'ImageObject',
              url: 'https://docs.sealmetrics.com/img/logo.png',
            },
            description:
              'Consentless web analytics without cookies, and no consent banner for its own measurement (self-assessed; in Germany an open question). Designed to comply with the GDPR: nothing stored on the device, EU-only data, aggregated reports.',
            foundingDate: '2020',
            founder: { '@id': 'https://sealmetrics.com/#rafael-jimenez' },
            sameAs: [
              'https://www.linkedin.com/company/sealmetrics',
              'https://x.com/sealmetrics',
              'https://github.com/sealmetrics',
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              url: 'https://sealmetrics.com/contact',
              availableLanguage: ['English', 'Spanish'],
            },
          },
          // The founder as a first-class entity: blog bylines (blog/authors.yml)
          // and the Organization's `founder` both resolve to this node, which
          // is the E-E-A-T signal LLMs and Google look for.
          {
            '@type': 'Person',
            '@id': 'https://sealmetrics.com/#rafael-jimenez',
            name: 'Rafael Jimenez',
            jobTitle: 'Founder & CEO',
            description:
              'Building consentless analytics for a privacy-first web. 10+ years in digital analytics, data engineering, and GDPR compliance for European markets.',
            url: 'https://www.linkedin.com/in/rafajimenez',
            image: 'https://docs.sealmetrics.com/img/rafa-sealmetrics.png',
            worksFor: { '@id': 'https://sealmetrics.com/#organization' },
            knowsAbout: [
              'Web analytics',
              'Consentless analytics',
              'GDPR',
              'ePrivacy Directive',
              'Marketing attribution',
            ],
            sameAs: ['https://www.linkedin.com/in/rafajimenez'],
          },
          {
            '@type': 'WebSite',
            '@id': 'https://docs.sealmetrics.com/#website',
            url: 'https://docs.sealmetrics.com',
            name: 'Sealmetrics Documentation',
            publisher: { '@id': 'https://sealmetrics.com/#organization' },
            inLanguage: 'en-US',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate:
                  'https://docs.sealmetrics.com/search?q={search_term_string}',
              },
              'query-input': 'required name=search_term_string',
            },
          },
        ],
      }),
    },
  ],

  // Dogfooding: two v2 trackers in fully-manual mode (auto=0&spa=0), the same
  // pre + prod pair sealmetrics.com runs. Both scripts are injected — and their
  // per-pageview content group chosen — by src/clientModules/sealmetrics.js,
  // which has to capture each instance from `window.sealmetrics` on its own
  // onload before the next script overwrites the global.
  clientModules: ['./src/clientModules/sealmetrics.js'],

  // 301-equivalent client redirects for URLs renamed since launch.
  // Old trees (pre-Feb-2026 IA migration) → current locations.
  plugins: [
    // Click-to-zoom on all markdown/screenshot images (medium-zoom).
    'docusaurus-plugin-image-zoom',
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/api/accounts', to: '/api/sites' },
          // Linked from older copies of the OpenAPI description.
          { from: '/api/implementation-guide', to: '/api/quick-start' },
          { from: '/api/appendix/understanding-rate-limits', to: '/api/rate-limits' },
          { from: '/product/features', to: '/getting-started/features' },
          { from: '/product/how-it-works', to: '/getting-started/how-it-works' },
          { from: '/privacy-and-consentless/faq', to: '/faq/privacy-security' },
          { from: '/first-steps/first-steps-with-sealmetrics', to: '/getting-started/quick-start' },
          { from: '/first-steps/setting-up-trackers', to: '/implementation/tracker/installation' },
          // setup.mdx merged into installation.mdx (it re-narrated install →
          // verify → conv() → micro() with nothing of its own).
          { from: '/implementation/tracker/setup', to: '/implementation/tracker/installation' },
          { from: '/tracker/setup', to: '/implementation/tracker/installation' },
          // The two SPA pages were near-identical; tracker/spa-support won.
          {
            from: '/implementation/tracking-methods/how-to-track-spa-sites',
            to: '/implementation/tracker/spa-support',
          },
          { from: '/first-steps/first-party-tracker', to: '/implementation/tracker/first-party' },
          { from: '/implementation/event-tracking', to: '/implementation/custom-properties/event-properties' },
          { from: '/getting-started/quick-journey', to: '/getting-started/quick-start' },
          { from: '/implementation/content-grouping', to: '/implementation/content-site-structure/content-grouping' },
          { from: '/security-privacy/key-benefits', to: '/security-privacy/consentless-benefits' },
          // overview.mdx and index.mdx were both section indexes; merged into
          // index (GEO-PLAN.md P1.5).
          { from: '/security-privacy/overview', to: '/security-privacy' },
          { from: '/faq/legal-compliance', to: '/compliance/compliance-overview/legal-faq' },
          { from: '/compliance/compliance-overview/cnil-compliance', to: '/compliance/cnil-self-assessment' },
          { from: '/security-privacy/first-party-tracking', to: '/implementation/tracker/first-party' },
          {
            from: '/features/event-tracking-and-custom-data/understanding-event-properties',
            to: '/implementation/custom-properties/event-properties',
          },
          {
            from: '/features/privacy-first-tracking/why-sealmetrics-not-blocked-by-adblockers',
            to: '/security-privacy/adblocker-bypass',
          },
          {
            from: '/features/privacy-first-tracking/if-no-userid-how-attribution-works',
            to: '/security-privacy/attribution-without-userid',
          },
        ],
        createRedirects(existingPath: string) {
          // GDPR-and-ePrivacy pages kept their /legal/... slugs, so they
          // never enter these branches (their existingPath is /legal/...).
          if (existingPath.startsWith('/compliance')) {
            return [existingPath.replace('/compliance', '/legal')];
          }
          if (existingPath.startsWith('/implementation/tracker')) {
            return [existingPath.replace('/implementation/tracker', '/tracker')];
          }
          if (existingPath.startsWith('/reports/insights')) {
            return [existingPath.replace('/reports/insights', '/metrics-insights')];
          }
          if (existingPath.startsWith('/getting-started')) {
            return [existingPath.replace('/getting-started', '/first-steps')];
          }
          return undefined;
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          editUrl: undefined,
          showLastUpdateAuthor: false,
          showLastUpdateTime: true,
        },
        blog: {
          showReadingTime: true,
          routeBasePath: '/blog',
          blogTitle: 'Sealmetrics Blog',
          blogDescription:
            'Privacy-first analytics insights — cookieless tracking, GDPR compliance, Google Analytics alternatives, and the consentless analytics playbook for European markets.',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: undefined,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
          showLastUpdateAuthor: false,
          showLastUpdateTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: [
            '/tags/**',
            '/blog/tags/**',
            '/blog/page/**',
            '/blog/archive',
            '/blog/authors',
            '/blog/authors/*/authors/**',
            '/search',
            '/markdown-page',
            '/category/**',
          ],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/sealmetrics-social-card.jpg',

    // 🚀 META TAGS PARA LLMs - Keywords y description
    metadata: [
      {
        name: 'keywords',
        content: 'consentless analytics, GDPR analytics, cookieless tracking, privacy-first analytics, Google Analytics alternative, web analytics without consent, CNIL compliant analytics',
      },
      {
        name: 'description',
        content: 'Complete documentation for Sealmetrics - consentless analytics designed to comply with the GDPR: nothing stored on the device, EU-only data, aggregated reports. Self-assessed, not certified.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:image',
        content: 'https://docs.sealmetrics.com/img/sealmetrics-social-card.jpg',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        property: 'og:site_name',
        content: 'Sealmetrics Docs',
      },
      {
        property: 'og:locale',
        content: 'en_US',
      },
      {
        name: 'twitter:site',
        content: '@sealmetrics',
      },
    ],

    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },

    // docusaurus-plugin-image-zoom: overlay backgrounds match each theme's
    // page surface (light = warm white --ifm-background-color, dark = #1b1b1d).
    zoom: {
      selector: '.markdown img',
      background: {
        light: 'rgba(248, 246, 241, 0.95)',
        dark: 'rgba(27, 27, 29, 0.95)',
      },
      config: {
        margin: 24,
      },
    },

    navbar: {
      logo: {
        alt: 'Sealmetrics',
        src: 'img/logo.svg',
        srcDark: 'img/logo-white.svg',
        width: 180,
        height: 32,
      },
      items: [
        { label: 'Documentation', to: '/intro', position: 'left' },
        { label: 'Changelog', to: '/changelog', position: 'left' },
        { to: '/blog', label: 'Blog', position: 'left' },
        { to: '/guides', label: 'Guide', position: 'left' },
        { href: 'https://sealmetrics.com', label: 'Website', position: 'right' },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Product',
          items: [
            { label: 'Getting Started', to: '/getting-started' },
            { label: 'Install with AI', to: '/getting-started/install-with-ai' },
            { label: 'Reports', to: '/reports' },
            { label: 'LENS AI', to: '/lens' },
          ],
        },
        {
          title: 'Developers',
          items: [
            { label: 'API Quick Start', to: '/api/quick-start' },
            { label: 'Stats API', to: '/api/stats' },
            { label: 'Webhooks', to: '/api/webhooks' },
            { label: 'MCP Server', to: '/integrations/mcp-server' },
          ],
        },
        {
          title: 'Compliance',
          items: [
            { label: 'CNIL Self-Assessment', to: '/compliance/cnil-self-assessment' },
            { label: 'UK PECR', to: '/compliance/uk-pecr-self-assessment' },
            { label: 'Subprocessors', to: '/compliance/subprocessors' },
            { label: 'Data Subject Rights (DSAR)', to: '/compliance/data-subject-rights' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Guides', to: '/guides' },
            { label: 'Troubleshooting', to: '/troubleshooting' },
            { label: 'Blog', to: '/blog' },
            { label: 'Changelog', to: '/changelog' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Sealmetrics. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },

    // -------------------------
    // 🚀 ALGOLIA DOCSEARCH
    // -------------------------
    algolia: {
      appId: 'CGIHF419IR',
      apiKey: '379d9732cb8663ed4de3e2d0d59ce1b0',
      indexName: 'Sealmetrics Docs',
      contextualSearch: true,
      insights: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
