<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-vue-next'
import GuideSegmentedControl from '../shell/GuideSegmentedControl.vue'
import { standardsPhoto } from '../../data/standardsPhotos.js'

const baselines = [
  {
    id: 'website',
    label: 'Website 浅色',
    use: '新版首页、新功能页和解决方案页',
    example: 'https://www.salesmartly.com/',
    layoutCode: 'S-07',
    photo: 'home',
    desktopHeight: 1050,
    alt: 'SaleSmartly 新版浅色首页'
  },
  {
    id: 'legacy',
    label: 'Legacy 深色',
    use: '既有深色功能详情页',
    example: 'https://www.salesmartly.com/features/omni-channel-chat/',
    layoutCode: 'S-01',
    photo: 'legacy',
    desktopHeight: 900,
    alt: 'SaleSmartly 全渠道沟通深色首屏'
  }
]

const displays = [
  { id: 'desktop', label: '桌面', icon: Monitor },
  { id: 'mobile', label: '手机', icon: Smartphone }
]
const activeId = ref('website')
const display = ref(window.matchMedia('(max-width: 640px)').matches ? 'mobile' : 'desktop')
const active = computed(() => baselines.find((baseline) => baseline.id === activeId.value))
const photo = computed(() => standardsPhoto(active.value.photo + '-' + display.value))
</script>

<template>
  <div class="preview">
    <div class="toolbar">
      <GuideSegmentedControl v-model="activeId" label="视觉体系" :options="baselines" />
      <GuideSegmentedControl v-model="display" label="预览设备" :options="displays" />
    </div>

    <div class="stage" :class="{ 'is-mobile': display === 'mobile' }">
      <img
        :src="photo"
        :alt="active.alt + '（' + (display === 'mobile' ? '手机' : '桌面') + '）'"
        :width="display === 'mobile' ? 390 : 1440"
        :height="display === 'mobile' ? 844 : active.desktopHeight"
      />
    </div>

    <div class="notes">
      <p aria-live="polite">{{ active.use }}</p>
      <div class="example-links">
        <a :href="'../#' + active.layoutCode">版式示例 {{ active.layoutCode }} <ArrowUpRight :size="14" aria-hidden="true" /></a>
        <a :href="active.example">官网原页 <ArrowUpRight :size="14" aria-hidden="true" /></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.toolbar,
.notes {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 12px 14px;
}

.stage {
  display: grid;
  justify-items: center;
  padding: clamp(8px, 2vw, 16px);
  border-block: 1px solid var(--border);
  background: var(--surface-soft);
}

.stage img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.stage.is-mobile img {
  width: min(100%, 390px);
}

.notes {
  font-size: 13px;
  color: var(--text-secondary);
}

.example-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
}

.notes a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--primary-hover);
  font-weight: 600;
  text-decoration: none;
}

.notes a:hover {
  text-decoration: underline;
}
</style>
