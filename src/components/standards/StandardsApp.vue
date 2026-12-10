<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { Component, Layers, Palette, Smartphone } from 'lucide-vue-next'
import GuideIntro from '../shell/GuideIntro.vue'
import GuideNav from '../shell/GuideNav.vue'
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

const sidebar = ref(null)
const main = ref(null)
const activeSection = ref(sections[0].id)
let scrollFrame = 0
let sectionElements = []

function updateActiveSection() {
  scrollFrame = 0
  const root = document.documentElement
  const anchorPadding = Number.parseFloat(getComputedStyle(root).scrollPaddingBlockStart)
  const mobileNavHeight = window.innerWidth <= 760 ? sidebar.value.offsetHeight : 0
  const activationLine = anchorPadding + mobileNavHeight + 8
  const atBottom = root.scrollHeight - window.innerHeight - window.scrollY <= 2
  const current = atBottom
    ? sectionElements.at(-1)
    : sectionElements.findLast((section) => section.getBoundingClientRect().top <= activationLine)
  activeSection.value = current?.id || sections[0].id
}

function scheduleSectionUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateActiveSection)
}

onMounted(() => {
  sectionElements = Array.from(main.value.children)
  const linkedHeading = document.getElementById(window.location.hash.slice(1))
  linkedHeading?.scrollIntoView()
  updateActiveSection()
  window.addEventListener('scroll', scheduleSectionUpdate, { passive: true })
  window.addEventListener('resize', scheduleSectionUpdate)
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleSectionUpdate)
  window.removeEventListener('resize', scheduleSectionUpdate)
  window.cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div class="standards">
    <GuideNav page="standards" />
    <GuideIntro
      title="官网视觉规范"
      description="对照视觉基线、样式数值和组件示意。"
    />

    <div class="container page">
      <aside ref="sidebar" class="sidebar">
        <nav aria-label="规范目录">
          <a
            v-for="section in sections"
            :key="section.id"
            :href="'#' + section.id"
            :aria-current="activeSection === section.id ? 'location' : undefined"
          >
            <component :is="section.icon" :size="17" aria-hidden="true" />
            {{ section.label }}
          </a>
        </nav>
      </aside>

      <main ref="main">
        <section id="baselines" aria-labelledby="baselines-title" tabindex="-1">
          <h2 id="baselines-title">视觉基线</h2>
          <StandardsPreview />
        </section>

        <section id="foundations" aria-labelledby="foundations-title" tabindex="-1">
          <h2 id="foundations-title">基础样式</h2>
          <StandardsFoundations />
        </section>

        <section id="components" aria-labelledby="components-title" tabindex="-1">
          <h2 id="components-title">组件选型</h2>
          <StandardsCatalog />
        </section>

        <section id="mobile" aria-labelledby="mobile-title" tabindex="-1">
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
  background: var(--bg);
  color: var(--text);
}

.page {
  display: grid;
  max-width: calc(var(--guide-content-width) + 2 * var(--guide-gutter));
  gap: clamp(20px, 3vw, 36px);
  grid-template-columns: 164px minmax(0, 1fr);
  padding: 28px var(--guide-gutter) 72px;
}

.sidebar {
  position: sticky;
  inset-block-start: calc(var(--guide-nav-height) + 16px);
  align-self: start;
}

.sidebar nav {
  display: grid;
  gap: 4px;
  padding: 6px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.sidebar a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding-inline: 10px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.sidebar a:hover {
  background: var(--surface-soft);
}

.sidebar a[aria-current="location"] {
  border-color: #bfdbfe;
  background: var(--primary-soft);
  color: var(--primary-hover);
}

.sidebar a:focus-visible,
section:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

.sidebar svg {
  flex: none;
  color: var(--text-muted);
}

.sidebar [aria-current="location"] svg {
  color: inherit;
}

section + section {
  margin-block-start: 48px;
}

h2 {
  margin-block-end: 14px;
  font-size: var(--guide-section-title-size);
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
  background: var(--surface);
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
    gap: 16px;
    padding-block-start: 0;
  }

  .sidebar {
    z-index: 25;
    inset-block-start: var(--guide-nav-height);
    margin-inline: calc(-1 * var(--guide-gutter));
    padding: 5px var(--guide-gutter);
    border-block-end: 1px solid var(--border);
    background: var(--surface);
  }

  .sidebar nav {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 3px;
    padding: 0;
    border: 0;
  }

  .sidebar a {
    justify-content: center;
    padding-inline: 3px;
    text-align: center;
    font-size: clamp(12px, 2vw, 14px);
  }

  .sidebar svg {
    display: none;
  }

  main > section,
  :deep(#type-specimens-title),
  :deep(#layout-diagram-title) {
    scroll-margin-block-start: 51px;
  }

  .mobile-checks {
    grid-template-columns: 1fr;
  }
}
</style>
