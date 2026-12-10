<script setup>
import { Monitor, Smartphone } from 'lucide-vue-next'
import { useCatalogStore } from '../../composables/useCatalogStore.js'
import GuideIntro from './GuideIntro.vue'
import GuideSegmentedControl from './GuideSegmentedControl.vue'

const { speed, setSpeed, cardViewport, setCardViewport } = useCatalogStore()

const speedOptions = [
  { label: '利落 0.28s', id: '0.28s' },
  { label: '舒缓 0.5s', id: '0.5s' },
  { label: '偏慢 1.05s', id: '1.05s' }
]
const viewportOptions = [
  { id: 'desktop', label: '桌面端', icon: Monitor },
  { id: 'mobile', label: '手机端', icon: Smartphone }
]
</script>

<template>
  <GuideIntro
    title="官网常用样式 & 动效速查"
    description="选版式、试动效，拼装整页后复制规格话术。"
  >
    <div class="hero-controls">
      <GuideSegmentedControl
        label="组件预览端切换"
        :options="viewportOptions"
        :model-value="cardViewport"
        @update:model-value="setCardViewport"
      />
      <GuideSegmentedControl
        label="全局动效节奏切换"
        :options="speedOptions"
        :model-value="speed"
        @update:model-value="setSpeed"
      />
    </div>
  </GuideIntro>
</template>

<style scoped>
.hero-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

</style>
