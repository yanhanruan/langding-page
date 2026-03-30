<script setup lang="ts">
// pages/index.vue
// 在 Nuxt 4 中，components 目录下的组件默认可自动导入，
// 因此这里不需要手动 import Navbar/Hero 等组件。
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-950">
    <Navbar />

    <main>
      <Hero />
      <FeaturesSection />
      <Testimonials />
      <Pricing />
      <CtaSection />
    </main>

    <Footer />
  </div>
</template>
