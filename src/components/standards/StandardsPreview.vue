<script setup>
import { computed, ref } from 'vue'
import { LayoutDashboard, Monitor, Smartphone } from 'lucide-vue-next'

const baselines = [
  {
    id: 'website',
    label: 'Website 浅色',
    use: '新版首页、新建功能页与解决方案页、公共组件默认态',
    spec: '白底搭配 #F5F6F8 分组，标题 #111936，行动色 #1D4ED8，圆角 12–28px。',
    example: 'https://www.salesmartly.com/'
  },
  {
    id: 'legacy',
    label: 'Legacy 深色',
    use: '历史功能详情页，以及沿用旧样式的机会卡和评价流',
    spec: '首屏 #0D111A → #04050A，使用胶囊 CTA 与最大 48px 圆角的交替图文卡片。',
    example: 'https://www.salesmartly.com/features/omni-channel-chat/'
  }
]

const activeId = ref('website')
const mobile = ref(false)
const active = computed(() => baselines.find((baseline) => baseline.id === activeId.value))
</script>

<template>
  <div class="preview">
    <div class="toolbar">
      <div class="switch" role="group" aria-label="视觉体系">
        <button
          v-for="baseline in baselines"
          :key="baseline.id"
          type="button"
          :aria-pressed="activeId === baseline.id"
          @click="activeId = baseline.id"
        >{{ baseline.label }}</button>
      </div>
      <div class="switch" role="group" aria-label="预览设备">
        <button type="button" :aria-pressed="!mobile" @click="mobile = false">
          <Monitor :size="15" aria-hidden="true" /> 桌面
        </button>
        <button type="button" :aria-pressed="mobile" @click="mobile = true">
          <Smartphone :size="15" aria-hidden="true" /> 手机
        </button>
      </div>
    </div>

    <div class="stage">
      <div class="sample" :class="[active.id, { 'is-mobile': mobile }]">
        <div class="sample-copy">
          <span class="eyebrow">全渠道客服</span>
          <p class="sample-title">让每一次对话<br />都能及时响应</p>
          <p class="sample-desc">在一个工作台处理来自社媒与独立站的消息。</p>
          <div class="sample-actions">
            <span>开启免费试用</span>
            <span>预约演示</span>
          </div>
        </div>
        <div class="workbench" aria-hidden="true">
          <div class="workbench-label"><LayoutDashboard :size="17" /> 会话工作台</div>
          <div class="workbench-content">
            <div class="workbench-list"><i></i><i></i><i></i></div>
            <div class="workbench-chat">
              <span>请问可以配送到海外吗？</span>
              <span>可以，请告诉我收货地区。</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="notes">
      <div aria-live="polite">
        <p><strong>{{ active.use }}</strong></p>
        <p>{{ active.spec }}</p>
      </div>
      <a :href="active.example">查看官网示例 ↗</a>
    </div>
  </div>
</template>

<style scoped>
.preview {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.toolbar, .notes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  flex-wrap: wrap;
  padding: 12px 16px;
  background: var(--surface);
}

.switch {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  background: var(--surface-soft);
  border-radius: 9px;
  padding: 3px;
}

.switch button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid transparent;
  border-radius: 7px;
  padding: 5px 10px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  cursor: pointer;
}

.switch [aria-pressed="true"] {
  border-color: var(--border);
  background: var(--surface);
  color: var(--primary-hover);
  font-weight: 600;
}

.stage {
  display: grid;
  place-items: start center;
  padding: clamp(12px, 2vw, 24px);
  border-block: 1px solid var(--border);
  background: var(--surface-soft);
  min-height: 390px;
}

.sample {
  --sample-line: #dce2f2;
  width: 100%;
  display: grid;
  gap: 24px;
  align-items: center;
  justify-items: center;
  padding: clamp(18px, 4vw, 34px);
  border: 1px solid var(--sample-line);
  border-radius: 17px;
  background-color: #f5f6f8;
  background-image: linear-gradient(#dce2f269 1px, transparent 1px),
    linear-gradient(90deg, #dce2f269 1px, transparent 1px);
  background-size: 24px 24px;
  text-align: center;
}

.sample.legacy {
  --sample-line: #34405a;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 348px;
  background: radial-gradient(ellipse at 70% 100%, #233264, transparent 55%),
    linear-gradient(#0d111a, #04050a);
  color: #f1f5f9;
  text-align: left;
}

.sample.is-mobile {
  width: min(100%, 390px);
  grid-template-columns: minmax(0, 1fr);
}

.sample-title {
  margin-block: 10px 8px;
  font-size: clamp(26px, 4vw, 43px);
  font-weight: 800;
  line-height: 1.2;
}

.sample:where(.is-mobile) .sample-title {
  font-size: 28px;
}

.eyebrow {
  display: inline-block;
  padding: 2px 10px;
  border: 1px solid #dce2f2;
  border-radius: 999px;
  background: #f8faff;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 600;
}

.legacy .eyebrow {
  padding-inline: 0;
  border-color: transparent;
  background: transparent;
  color: #93c5fd;
}

.sample-desc {
  color: #526075;
  font-size: 13px;
}

.legacy .sample-desc {
  color: #94a3b8;
}

.sample-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.sample-actions span {
  display: grid;
  place-items: center;
  min-height: 54px;
  padding: 6px 14px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  background: #fff;
  color: #374151;
  font-size: 12px;
  font-weight: 600;
}

.sample-actions span:first-child {
  border-color: #1d4ed8;
  background: #1d4ed8;
  color: #fff;
}

.legacy .sample-actions {
  justify-content: flex-start;
}

.legacy .sample-actions span {
  min-height: 48px;
  border-color: #333bfa;
  border-radius: 999px;
  background: #333bfa;
  color: #fff;
}

.legacy .sample-actions span:first-child {
  border-color: #fff;
  background: transparent;
}

.is-mobile .sample-actions {
  display: grid;
  justify-content: stretch;
}

.workbench {
  width: min(100%, 450px);
  border: 1px solid var(--sample-line);
  border-radius: 12px;
  background: #fff;
  color: #111936;
  text-align: left;
  box-shadow: var(--shadow-md);
}

.workbench-label {
  display: flex;
  align-items: center;
  gap: 7px;
  border-bottom: 1px solid #dce2f2;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 650;
}

.workbench-label svg {
  color: #1d4ed8;
}

.workbench-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
}

.workbench-list, .workbench-chat {
  display: grid;
  gap: 6px;
  padding: 10px;
}

.workbench-list {
  align-content: center;
  border-right: 1px solid #dce2f2;
}

.workbench-list i {
  height: 7px;
  border-radius: 4px;
  background: #dce2f2;
}

.workbench-list i:first-child, .workbench-chat span:last-child {
  background: #dbeafe;
}

.workbench-chat span {
  justify-self: start;
  padding: 4px 7px;
  border-radius: 6px;
  background: #f5f6f8;
  font-size: 10px;
}

.workbench-chat span:last-child {
  justify-self: end;
}

.is-mobile .workbench-content {
  grid-template-columns: 1fr;
}

.is-mobile .workbench-list {
  display: none;
}

.notes {
  align-items: flex-start;
  font-size: 13px;
  color: var(--text-secondary);
}

.notes a {
  color: var(--primary-hover);
  font-weight: 600;
}

@media (max-width: 560px) {
  .sample.legacy {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
