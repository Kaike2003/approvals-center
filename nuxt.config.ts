import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/ui", "@pinia/nuxt"],
  vite: {
    plugins: [tailwindcss()],
  },
  pinia: {
    storesDirs: ["defineStore"],
  },
  
});
