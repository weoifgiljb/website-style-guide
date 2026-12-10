<script setup>
import { computed, ref } from 'vue'
import { ChevronDown, Search } from 'lucide-vue-next'
import { componentGroups, websiteComponents } from '../../data/websiteStandards.js'
import { LAYOUT_DEMO_MAP } from '../demos/layouts/index.js'

const groups = [{ id: 'all', label: '全部' }, ...componentGroups]
const activeGroup = ref('all')
const query = ref('')
const openKey = ref(null)

const filteredComponents = computed(() => {
  const terms = query.value.toLowerCase().trim().split(/\s+/)
  return websiteComponents.filter((item) => {
    const inGroup = activeGroup.value === 'all' || item.group === activeGroup.value
    const text = [item.name, item.code, item.use, item.detail].join(' ').toLowerCase()
    return inGroup && terms.every((term) => text.includes(term))
  })
})

function showPreview(key) {
  openKey.value = openKey.value === key ? null : key
}
</script>

<template>
  <div class="catalog">
    <div class="filters">
      <div class="groups" role="group" aria-label="组件分类">
        <button
          v-for="group in groups"
          :key="group.id"
          type="button"
          :aria-pressed="activeGroup === group.id"
          @click="activeGroup = group.id"
        >{{ group.label }}</button>
      </div>
      <div class="search">
        <Search :size="17" aria-hidden="true" />
        <input v-model="query" type="search" aria-label="搜索组件" placeholder="搜组件名或使用场景" />
      </div>
    </div>

    <p class="sr-only" role="status">{{ filteredComponents.length }} 项组件</p>
    <ul v-if="filteredComponents.length" class="components">
      <li v-for="item in filteredComponents" :key="item.code">
        <h3>{{ item.name }}</h3>
        <code>{{ item.code }}</code>
        <p class="use">{{ item.use }}</p>
        <p class="detail">{{ item.detail }}</p>
        <template v-if="item.demoKey">
          <button
            type="button"
            class="preview-toggle"
            :aria-expanded="openKey === item.demoKey"
            :aria-controls="'preview-' + item.demoKey"
            @click="showPreview(item.demoKey)"
          >
            {{ openKey === item.demoKey ? '收起示意' : '查看版式示意' }}
            <ChevronDown :size="15" aria-hidden="true" />
          </button>
          <div :id="'preview-' + item.demoKey" :hidden="openKey !== item.demoKey" class="demo">
            <component
              :is="LAYOUT_DEMO_MAP[item.demoKey]"
              v-if="openKey === item.demoKey"
              compact
            />
          </div>
        </template>
      </li>
    </ul>
    <p v-else class="empty">未找到组件。试试「首屏」「FAQ」或「预约演示」。</p>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.groups {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.groups button {
  padding: 6px 11px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text-secondary);
  cursor: pointer;
}

.groups [aria-pressed="true"], .groups button:hover {
  border-color: #bfdbfe;
  background: var(--primary-soft);
  color: var(--primary-hover);
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-inline: 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-muted);
}

.search input {
  min-width: 0;
  width: 170px;
  min-height: 34px;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 14px;
}

.search:focus-within {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

.search input:focus-visible {
  outline: none;
}

.components {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 12px;
  list-style: none;
}

.components li, .empty {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  overflow-wrap: anywhere;
}

.components h3 {
  font-size: 16px;
}

.components code {
  color: var(--primary-hover);
  font-size: 12px;
}

.use {
  margin-top: 9px;
  font-size: 13px;
  font-weight: 650;
}

.detail, .empty {
  color: var(--text-secondary);
  font-size: 13px;
}

.detail {
  margin-top: 3px;
}

.preview-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  padding-block: 4px;
  border: none;
  background: transparent;
  color: var(--primary-hover);
  font-weight: 600;
  cursor: pointer;
}

.preview-toggle[aria-expanded="true"] svg {
  transform: rotate(180deg);
}

.demo {
  padding-top: 8px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 580px) {
  .components {
    grid-template-columns: 1fr;
  }
}
</style>
