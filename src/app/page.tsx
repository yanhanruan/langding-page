// src/app/page.tsx
// 主页面：组合所有 Feature 区块
import { Navbar } from "@/features/navbar";
import { Hero } from "@/features/hero";
import { FeaturesSection } from "@/features/features-section";
import { Testimonials } from "@/features/testimonials";
import { Pricing } from "@/features/pricing";
import { CtaSection, Footer } from "@/features/cta-footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* 固定导航 */}
      <Navbar />

      <main>
        {/* Hero 区域 */}
        <Hero />

        {/* 功能特性 */}
        <FeaturesSection />

        {/* 用户评价 */}
        <Testimonials />

        {/* 定价方案 */}
        <Pricing />

        {/* CTA 召唤 */}
        <CtaSection />
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}
