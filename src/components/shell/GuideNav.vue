<script setup>
import { BookOpen, LayoutGrid, Layers } from 'lucide-vue-next'

const props = defineProps({
  page: { type: String, required: true }
})

const home = props.page === 'standards' ? '../' : './'
const links = [
  { id: 'catalog', label: '样式与动效', href: home, icon: LayoutGrid },
  { id: 'standards', label: '视觉规范', href: home + 'standards/', icon: BookOpen }
]
</script>

<template>
  <header class="guide-nav">
    <div class="container nav-inner">
      <a :href="home" class="brand" aria-label="SaleSmartly 速查首页">
        <span class="brand-mark"><Layers :size="17" aria-hidden="true" /></span>
        <span>SaleSmartly</span>
      </a>

      <nav aria-label="指南导航">
        <a
          v-for="link in links"
          :key="link.id"
          :href="link.href"
          :aria-current="page === link.id ? 'page' : undefined"
        >
          <component :is="link.icon" :size="16" aria-hidden="true" />
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.guide-nav {
  position: sticky;
  inset-block-start: 0;
  z-index: 45;
  padding-inline: var(--guide-gutter);
  border-block-end: 1px solid var(--border);
  background: var(--surface);
}

.nav-inner {
  min-height: calc(var(--guide-nav-height) - 1px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 12px;
}

.brand, nav a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.brand {
  min-height: 42px;
  color: var(--text);
  font-size: 18px;
  font-weight: 750;
  letter-spacing: -0.025em;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--primary-hover);
  color: var(--surface);
}

nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

nav a {
  justify-content: center;
  min-height: 40px;
  padding-inline: 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
}

nav a:hover {
  background: var(--surface-soft);
}

nav a[aria-current="page"] {
  border-color: #bfdbfe;
  background: var(--primary-soft);
  color: var(--primary-hover);
}

a:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

@media (max-width: 520px) {
  .brand {
    gap: 6px;
    font-size: 16px;
  }

  .brand-mark {
    width: 26px;
    height: 26px;
    border-radius: 7px;
  }

  nav a {
    padding-inline: 8px;
    font-size: 13px;
  }

  nav svg {
    display: none;
  }
}

@media (max-width: 360px) {
  .brand-mark {
    display: none;
  }
}
</style>
