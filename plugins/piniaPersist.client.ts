import { defineNuxtPlugin } from "@nuxt/ui/runtime/inertia/stubs.js";
import { createPersistedState } from "pinia-plugin-persistedstate";

export default defineNuxtPlugin((nuxtApp) => {
  if (nuxtApp.$pinia) {
    nuxtApp.$pinia.use(createPersistedState());
  }
});
