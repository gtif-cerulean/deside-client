import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'
import "feather-icons";

const stacEndpoint = process.env.VITE_STAC_ENDPOINT || "https://gtif-cerulean.github.io/deside-catalog/staging/deside/catalog.json"; // staging as default

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "DESIDE",
  description: "DESIDE",
  appearance: false, // disable dark mode
  head: [
    [ // used in firstconfig.js
      'script',
      {},
      `window.__DESIDE_VITE_STAC_ENDPOINT__ = ${JSON.stringify(stacEndpoint)};`
    ],
    [
      'script',
      {},
      `
        var _paq = (window._paq = window._paq || []);
        _paq.push(["requireCookieConsent"]);
        _paq.push(["enableLinkTracking"]);
        (function () {
          var u = "https://nix.eox.at/piwik/";
          _paq.push(["setTrackerUrl", u + "matomo.php"]);
          _paq.push(["setSiteId", "11"]);
          var d = document,
            g = d.createElement("script"),
            s = d.getElementsByTagName("script")[0];
          g.async = true;
          g.src = u + "matomo.js";
          s.parentNode.insertBefore(g, s);
        })();
      `
    ]
  ],
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBar\.vue$/,
          replacement: fileURLToPath(
            new URL('./components/destine/DesideNavBar.vue', import.meta.url)
          )
        },
        {
          find: /^.*\/VPFooter\.vue$/,
          replacement: fileURLToPath(
            new URL('./components/destine/DesideFooter.vue', import.meta.url)
          )
        }
      ]
    }
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (el) => el.includes('-')
      }
    }
  },
  themeConfig: {
    logo: '/assets/deside_logo.svg',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Dashboard', link: '/uc1dashboard/' },
      // { text: 'UC2 Dashboard', link: '/uc2dashboard/' },
      // { text: 'Stories', link: '/stories/' },
      // { text: 'Editor', link: '/editor/' }
    ],
    theme: {
      brandConfig: {
        analytics: {
          siteId: 11,
          activity: {
            preset: "essential",
            include: [
              "eo-dash:*",
              "eox-itemfilter:search",
              "eox-chart:click:action",
            ],
            exclude: [
              "eo-dash:map-view-change",
              "eo-dash:map-button-open"
            ],
          },
        },
        legal: {
          privacyPolicy: 'https://platform.destine.eu/privacy-policies/',
        },
      },
    },
  }
})
