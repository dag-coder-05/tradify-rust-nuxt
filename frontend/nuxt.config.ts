export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  modules: [
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@primevue/nuxt-module",
    "z-vue-scan-nuxt-module",
  ],
  runtimeConfig: {
    public: {
      backend: "http://localhost:8000",
      proxy: "/api",
    },
  },
  primevue: {
    autoImport: false,
    // importPT: { from: "~/configs/components.js" },
    components: {
      include: [],
    },
    directives: {
      include: [],
    },
    composables: {
      include: [],
    },
  },
  vueScan: {
    enable: false,
    hideComponentName: true,
  },
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: [400, 500, 600, 700, 800],
        subsets: ["cyrillic", "latin"],
      },
      {
        name: "Barlow",
        provider: "google",
        weights: [400, 500, 600, 700, 800],
        subsets: ["latin"],
      },
    ],
    experimental: {
      disableLocalFallbacks: true,
    },
  },
  // nitro: {
  //   prerender: {
  //     crawlLinks: true,
  //     routes: [], // может быть пустым
  //     ignore: [
  //       // пути, которые не пререндерим
  //       "/login",
  //       "/my/**",
  //     ],
  //   },
  //   hooks: {
  //     "prerender:routes"({ routes }) {
  //       // например, удалить все маршруты кроме корня:
  //       routes.clear();
  //       routes.push("/"); // оставить только корень
  //     },
  //   },
  // },
  icon: {
    mode: "svg",
    serverBundle: {
      collections: ["solar"],
    },
  },
  css: ["~/assets/globals.css"],
});
