# Landing Page 项目说明（新手友好版）

这是一个基于 **Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS** 的落地页项目。
页面内容主要是一个类似 Grammarly 官网风格的营销首页。

---

## 1. 项目结构

> 目前主要会用到这几个目录：

```text
components/      # 页面可复用组件（导航、Hero、定价卡片等）
pages/           # 路由页面（Nuxt 会自动根据文件生成路由）
utils/           # 工具函数（例如 class 合并函数 cn）
assets/css/      # 全局样式
```

### 关键文件说明

- `pages/index.vue`
  - 首页入口，负责按顺序组合页面模块。
  - 会看到 `<Navbar /> <Hero /> <FeaturesSection /> ...` 这些组件。

- `components/*.vue`
  - 每个文件对应一个页面区块或 UI 基础组件：
    - `Navbar.vue`：顶部导航
    - `Hero.vue`：首屏文案 + 右侧预览
    - `FeaturesSection.vue`：功能卡片区
    - `Testimonials.vue`：用户评价
    - `Pricing.vue`：定价卡片
    - `CtaSection.vue`：底部行动号召
    - `Footer.vue`：页脚
    - `UiButton.vue` / `UiBadge.vue`：通用按钮和标签组件

- `utils/index.ts`
  - `cn()`：用于合并 Tailwind 类名，避免冲突。

---

## 2. 如何启动项目

在项目根目录打开终端后执行：

```bash
npm install
npm run dev
```

启动后通常访问：

```text
http://localhost:3000
```

---

## 3. 新手推荐上手顺序

1. 先看 `pages/index.vue`
   - 理解页面是由哪些组件拼起来的。

2. 再看 `components/Hero.vue`
   - 这个组件里有“打字机效果”的逻辑，能学到基础响应式和生命周期。

3. 看 `components/UiButton.vue` 和 `components/UiBadge.vue`
   - 学会这个项目如何通过 `cva` 管理样式变体（variant/size）。

4. 最后看 `utils/index.ts`
   - 理解 `cn()` 为什么能减少 Tailwind 类名冲突问题。

---

## 4. 常见修改场景

### 修改页面文案
- 直接进入对应组件，改模板中的文本即可。

### 新增一个功能卡片（Features）
- 在 `components/FeaturesSection.vue` 的 `featureList` 里新增对象。
- 如果是新 `iconType`，记得在模板里补对应图标分支。

### 调整按钮样式
- 去 `components/UiButton.vue` 中的 `buttonVariants` 修改 `variant` 或 `size`。

---

## 5. 小提示（避免踩坑）

- Nuxt 里 `components/` 通常支持自动导入，不一定要手动 `import`。
- 使用 Tailwind 时，类名很多是正常现象，推荐通过 `cn()` 统一组合。
- 修改动画/定时器逻辑后，注意是否在 `onUnmounted` 里正确清理。

---

建议每次只改一个组件，改完就刷新页面观察变化，这样最容易建立直觉。
