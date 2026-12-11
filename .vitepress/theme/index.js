// https://vitepress.dev/guide/custom-theme
import { h } from "vue";
import { useRoute } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import CookieBanner from "@eox/pages-theme-eox/src/components/CookieBanner.vue";
import CookieSettings from "@eox/pages-theme-eox/src/components/CookieSettings.vue";
import {
  trackEoxActivity,
  trackRouterNavigation,
} from "@eox/pages-theme-eox/src/helpers";

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  Layout: () => {
    const route = useRoute();
    return h("div", { class: "deside-theme-root" }, [
      h(DefaultTheme.Layout, null, {
        "not-found": () =>
          !import.meta.env.SSR && route.path.endsWith("/cookie-settings")
            ? h(CookieSettings)
            : undefined,
      }),
      !import.meta.env.SSR ? h(CookieBanner) : null,
    ]);
  },
  async enhanceApp({ router, siteData }) {
    if (!import.meta.env.SSR) {
      const analyticsConfig =
        siteData.value.themeConfig.theme?.brandConfig?.analytics;
      if (analyticsConfig) {
        trackRouterNavigation(router);
        trackEoxActivity(true, router, analyticsConfig.activity);
      }

      await import("./style.css");
      await import("@eodash/eodash/webcomponent");
      await import("@eox/layout");
      await import("@eox/itemfilter");
      await import("@eox/map");
      await import("@eox/chart");
      await import("@eox/map/src/plugins/advancedLayersAndSources");
      await import("@eox/drawtools");
      await import("@eox/jsonform");
      await import("@eox/stacinfo");
      await import("@eox/layercontrol");
      await import("color-legend-element");
      await import("@eox/timecontrol");
      await import("@eox/ui");
    }
  },
};
