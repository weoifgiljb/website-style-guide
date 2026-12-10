<script setup>
import { computed, ref } from 'vue'
import { Monitor, Smartphone } from 'lucide-vue-next'
import { typeStyles } from '../../data/websiteStandards.js'

const desktopMinWidth = 1024
const displays = [
  { id: 'desktop', label: '桌面 ≥' + desktopMinWidth + 'px', icon: Monitor },
  { id: 'mobile', label: '手机', icon: Smartphone }
]
const isDesktop = window.matchMedia('(min-width: ' + desktopMinWidth + 'px)').matches
const display = ref(isDesktop ? 'desktop' : 'mobile')
const specimens = computed(() => typeStyles.map((style) => ({ ...style, metrics: style[display.value] })))
</script>

<template>
  <section class="typography" aria-labelledby="type-specimens-title">
    <div class="type-header">
      <div>
        <h3 id="type-specimens-title">字体和层级</h3>
        <ul class="type-rules" aria-label="字体与标题规则">
          <li>拉丁文字 · Plus Jakarta Sans</li>
          <li>中文 · 系统无衬线</li>
          <li>每页一个 H1，其余用 H2–H4</li>
        </ul>
      </div>
      <div class="view-buttons" role="group" aria-label="字号预览设备">
        <button
          v-for="option in displays"
          :key="option.id"
          type="button"
          :aria-pressed="display === option.id"
          @click="display = option.id"
        >
          <component :is="option.icon" :size="15" aria-hidden="true" />
          {{ option.label }}
        </button>
      </div>
    </div>

    <ul class="specimens">
      <li v-for="{ token, sample, label, kind, weight, metrics } in specimens" :key="token" :class="kind">
        <span v-if="label" class="usage">{{ label }}</span>
        <p
          class="specimen-text"
          :style="{ fontSize: metrics.size + 'px', lineHeight: metrics.height, fontWeight: weight }"
        >{{ sample }}</p>
        <dl class="specimen-values">
          <div><dt class="visually-hidden">字号</dt><dd>{{ metrics.size }}px</dd></div>
          <div v-if="metrics.height && !metrics.wideSize">
            <dt class="visually-hidden">行高</dt>
            <dd>{{ metrics.heightRange || metrics.height }}</dd>
          </div>
          <div v-if="metrics.wideSize">
            <dt>{{ metrics.wideBreakpoint }}</dt><dd>{{ metrics.wideSize }}px</dd>
          </div>
          <div><dt class="visually-hidden">字重</dt><dd>{{ weight }}</dd></div>
        </dl>
      </li>
    </ul>

    <details class="type-tokens">
      <summary>字号类名</summary>
      <dl>
        <div v-for="style in typeStyles" :key="style.token">
          <dt>{{ style.label || style.sample }}</dt>
          <dd><code>{{ style.token }}</code></dd>
        </div>
      </dl>
    </details>
  </section>
</template>

<style scoped>
.typography {
  container-type: inline-size;
}

.type-header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: start;
  gap: 10px 16px;
  margin-bottom: 14px;
}

.type-rules {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  list-style: none;
  margin-top: 5px;
  color: var(--text-muted);
  font-size: 13px;
}

.type-rules li + li {
  border-inline-start: 1px solid var(--border-strong);
  padding-inline-start: 10px;
}

.view-buttons {
  display: inline-flex;
  flex: none;
  gap: 3px;
  padding: 3px;
  border-radius: 9px;
  background: var(--surface-soft);
}

.view-buttons button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  padding-inline: 10px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
}

.view-buttons [aria-pressed="true"] {
  border-color: var(--border);
  background: var(--surface);
  color: var(--primary-hover);
  font-weight: 650;
}

.specimens {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
  list-style: none;
}

.specimens li {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 7px;
  grid-column: span 2;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  padding: 10px 13px;
}

.specimens .hero {
  grid-column: 1 / -1;
  background: var(--primary-soft);
}

.specimens .small {
  grid-column: span 3;
}

.specimen-text {
  border-block: 1px dashed #bfdbfe;
  color: #111936;
  overflow-wrap: anywhere;
}

.hero .specimen-text {
  color: #1d4ed8;
}

.usage, .specimen-values {
  color: var(--text-muted);
  font-size: 12px;
}

.specimen-values, .specimen-values div {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.specimen-values {
  column-gap: 10px;
  font-variant-numeric: tabular-nums;
}

.specimen-values div + div::before {
  content: '·';
  margin-inline-end: 5px;
}

.type-tokens {
  margin-top: 7px;
  font-size: 13px;
  color: var(--text-secondary);
}

.type-tokens summary {
  width: fit-content;
  padding-block: 4px;
  cursor: pointer;
}

.type-tokens dl {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr));
  gap: 7px;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.type-tokens code {
  color: var(--primary-hover);
  overflow-wrap: anywhere;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@container (max-width: 660px) {
  .specimens .heading {
    grid-column: span 3;
  }

  .specimens .heading:nth-child(4) {
    grid-column: 1 / -1;
  }
}

@container (max-width: 395px) {
  .specimens .heading {
    grid-column: 1 / -1;
  }

  .type-rules {
    gap: 2px;
  }

  .type-rules li {
    flex-basis: 100%;
  }

  .type-rules li + li {
    border: none;
    padding-inline-start: 0;
  }
}
</style>
