<script setup>
import { ArrowLeft, Component, Layers, Palette, Smartphone } from 'lucide-vue-next'
import StandardsCatalog from './StandardsCatalog.vue'
import StandardsFoundations from './StandardsFoundations.vue'
import StandardsPreview from './StandardsPreview.vue'

const sections = [
  { id: 'baselines', label: '视觉基线', icon: Layers },
  { id: 'foundations', label: '基础样式', icon: Palette },
  { id: 'components', label: '组件选型', icon: Component },
  { id: 'mobile', label: '移动端验收', icon: Smartphone }
]

const mobileChecks = [
  { title: '先读文案', description: 'Hero、FeatureCard 和 Journey 左右分栏收成纵向单列，标题和说明排在产品图前。' },
  { title: '完整显示按钮文案', description: 'CtaGroup 可全宽堆叠或折行，保留至少 54px 的高度，并允许长文案撑高。' },
  { title: '收拢导航', description: '桌面菜单在 md 断点以下收进汉堡菜单抽屉，语言切换放在抽屉顶部。' },
  { title: '控制动态效果', description: '自动滚动的品牌墙提供暂停与继续控制。TextLink 和品牌墙尊重系统的减少动态效果设置。' }
]
</script>

<template>
  <div class="standards">
    <header class="topbar">
      <div class="container topbar-inner">
        <strong>SaleSmartly</strong>
        <a href="../">
          <ArrowLeft :size="16" aria-hidden="true" />
          返回样式与动效速查
        </a>
      </div>
    </header>

    <div class="container page">
      <aside class="sidebar">
        <nav aria-label="规范目录">
          <a v-for="section in sections" :key="section.id" :href="'#' + section.id">
            <component :is="section.icon" :size="17" aria-hidden="true" />
            {{ section.label }}
          </a>
        </nav>
      </aside>

      <main>
        <div class="heading">
          <h1>官网视觉规范</h1>
          <p>查看 SaleSmartly 官网的两套视觉基线，按场景选组件，并核对桌面与手机端的呈现。</p>
        </div>

        <section id="baselines" aria-labelledby="baselines-title">
          <h2 id="baselines-title">视觉基线</h2>
          <StandardsPreview />
        </section>

        <section id="foundations" aria-labelledby="foundations-title">
          <h2 id="foundations-title">基础样式</h2>
          <StandardsFoundations />
        </section>

        <section id="components" aria-labelledby="components-title">
          <h2 id="components-title">组件选型</h2>
          <StandardsCatalog />
        </section>

        <section id="mobile" aria-labelledby="mobile-title">
          <h2 id="mobile-title">移动端验收</h2>
          <p class="mobile-intro">用 390px 视口检查内容顺序、长文案、导航和动效。</p>
          <ul class="mobile-checks">
            <li v-for="check in mobileChecks" :key="check.title">
              <h3>{{ check.title }}</h3>
              <p>{{ check.description }}</p>
            </li>
          </ul>
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped>
.standards {
  min-height: 100vh;
  background: var(--surface);
  color: #111936;
}

.topbar {
  border-bottom: 1px solid var(--border);
  padding-inline: clamp(20px, 4vw, 48px);
}

.topbar-inner {
  min-height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.topbar strong {
  color: var(--primary-hover);
  font-size: 19px;
  letter-spacing: -0.025em;
}

.topbar a, .sidebar a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  text-decoration: none;
}

.topbar a {
  font-size: 13px;
  font-weight: 600;
}

.topbar a:hover, .sidebar a:hover {
  color: var(--primary-hover);
}

.page {
  display: grid;
  gap: clamp(32px, 5vw, 72px);
  grid-template-columns: 156px minmax(0, 1fr);
  padding: 48px clamp(20px, 4vw, 48px) 72px;
}

.sidebar nav {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 4px;
}

.sidebar a {
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
}

.sidebar a:hover {
  background: var(--primary-soft);
}

.sidebar svg {
  flex: none;
  color: var(--primary-hover);
}

.heading {
  margin-bottom: 36px;
}

h1 {
  font-size: clamp(32px, 5vw, 54px);
  line-height: 1.18;
}

.heading p {
  margin-top: 12px;
  max-width: 44rem;
  color: var(--text-muted);
}

section + section {
  margin-top: 56px;
}

h2 {
  margin-bottom: 14px;
  font-size: clamp(22px, 3vw, 29px);
  line-height: 1.35;
}

.mobile-intro {
  margin-bottom: 14px;
  color: var(--text-muted);
}

.mobile-checks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  list-style: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  gap: 1px;
  overflow: hidden;
  background: var(--border);
}

.mobile-checks li {
  padding: 18px;
  background: var(--surface-subtle);
}

.mobile-checks h3 {
  font-size: 16px;
}

.mobile-checks p {
  margin-top: 4px;
  font-size: 14px;
  color: var(--text-secondary);
}

@media (max-width: 760px) {
  .page {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding-top: 20px;
  }

  .sidebar nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
  }

  .sidebar a {
    padding: 7px 10px;
    font-size: 13px;
  }

  .mobile-checks {
    grid-template-columns: 1fr;
  }
}
</style>
