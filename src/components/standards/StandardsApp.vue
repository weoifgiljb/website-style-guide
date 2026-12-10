<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUpRight, Component, Layers, Palette, Smartphone } from 'lucide-vue-next'
import GuideIntro from '../shell/GuideIntro.vue'
import GuideNav from '../shell/GuideNav.vue'
import StandardsComponentGallery from './StandardsComponentGallery.vue'
import StandardsFoundations from './StandardsFoundations.vue'
import StandardsPreview from './StandardsPreview.vue'

const sections = [
  { id: 'baselines', label: '视觉基线', icon: Layers },
  { id: 'foundations', label: '基础样式', icon: Palette },
  { id: 'components', label: '组件规范', icon: Component },
  { id: 'mobile', label: '移动端', icon: Smartphone }
]

const mobileExamples = [
  { title: '多栏堆叠', code: 'P-04' },
  { title: '滚动降级', code: 'P-05' },
  { title: '悬浮遮挡', code: 'P-06' }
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
      description="官网实拍、基础样式和组件尺寸。"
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
          <h2 id="components-title">官网组件实拍</h2>
          <StandardsComponentGallery />
        </section>

        <section id="mobile" aria-labelledby="mobile-title" tabindex="-1">
          <h2 id="mobile-title">移动端示例</h2>
          <ul class="mobile-examples">
            <li v-for="example in mobileExamples" :key="example.code">
              <a :href="'../#' + example.code">
                <span>{{ example.title }}</span>
                <code>{{ example.code }}</code>
                <ArrowUpRight :size="14" aria-hidden="true" />
              </a>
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

.standards :deep(code) {
  font-family: inherit;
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

.mobile-examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
}

.mobile-examples a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding-inline: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.mobile-examples a:hover {
  border-color: #bfdbfe;
  background: var(--primary-soft);
}

.mobile-examples a:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

.mobile-examples code,
.mobile-examples svg {
  color: var(--primary-hover);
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

}
</style>
