// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  css: ['~/assets/css/globals.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'Grammarly – AI Writing Assistance',
      meta: [
        { name: 'description', content: "Work with an AI partner that helps turn your thoughts into writing that's clear, credible, and impossible to ignore." },
        { name: 'keywords', content: "grammar, writing, AI, spell check, proofreading" }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' }
      ]
    }
  }
})
