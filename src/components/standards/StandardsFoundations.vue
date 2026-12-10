<script setup>
import { ref } from 'vue'
import { colorGroups, layoutMetrics, typeStyles } from '../../data/websiteStandards.js'

const status = ref('')

async function copyColor(hex) {
  try {
    await navigator.clipboard.writeText(hex)
    status.value = '已复制 ' + hex
  } catch {
    status.value = '无法自动复制，可手动选取色值 ' + hex
  }
}
</script>

<template>
  <div class="foundations">
    <div>
      <div class="subheading">
        <h3>颜色</h3>
        <p>点击色值复制</p>
      </div>
      <ul class="colors">
        <li v-for="group in colorGroups" :key="group.label">
          <div class="swatches">
            <button
              v-for="hex in group.values"
              :key="hex"
              type="button"
              :aria-label="'复制 ' + hex"
              @click="copyColor(hex)"
            >
              <span class="swatch" :style="{ backgroundColor: hex }"></span>
              <code>{{ hex }}</code>
            </button>
          </div>
          <strong>{{ group.label }}</strong>
          <p>{{ group.use }}</p>
        </li>
      </ul>
      <p class="copy-status" role="status">{{ status }}</p>
    </div>

    <div>
      <h3>字体和层级</h3>
      <p class="hint">拉丁语系优先用 Plus Jakarta Sans，简体和繁体中文继承系统无衬线。页面保留一个 H1，后续标题按结构使用 H2–H4。字号档位按信息密度选择。</p>
      <div class="type-scroll" role="region" aria-label="移动端与桌面端字号表" tabindex="0">
        <table>
          <thead>
            <tr><th scope="col">档位与用途</th><th scope="col">手机字号 / 行高</th><th scope="col">桌面 ≥1024px</th><th scope="col">字重</th></tr>
          </thead>
          <tbody>
            <tr v-for="style in typeStyles" :key="style.token">
              <th scope="row"><code>{{ style.token }}</code><span>{{ style.label }}</span></th>
              <td>{{ style.mobile }}</td><td>{{ style.desktop }}</td><td>{{ style.weight }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <h3>宽度、留白与圆角</h3>
      <dl class="metrics">
        <div v-for="metric in layoutMetrics" :key="metric.label">
          <dt>{{ metric.label }}</dt>
          <dd>{{ metric.value }}</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.foundations {
  display: grid;
  gap: 24px;
}

.subheading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.subheading p, .hint {
  margin-block: 4px 12px;
  color: var(--text-muted);
  font-size: 13px;
}

.colors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 174px), 1fr));
  gap: 10px;
  list-style: none;
}

.colors li {
  padding: 11px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  font-size: 13px;
}

.colors p, th span {
  color: var(--text-muted);
}

.swatches {
  display: flex;
  gap: 4px;
  margin-bottom: 7px;
}

.swatches button {
  flex: 1;
  padding: 3px 3px 5px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface);
  color: var(--text-secondary);
  cursor: pointer;
}

.swatches button:hover {
  border-color: var(--primary);
}

.swatch {
  display: block;
  height: 32px;
  margin-bottom: 4px;
  border: 1px solid var(--border);
  border-radius: 4px;
}

.copy-status {
  min-height: 20px;
  margin-top: 6px;
  font-size: 13px;
  color: var(--primary-hover);
}

.type-scroll {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

th, td {
  padding: 9px 12px;
  border-bottom: 1px solid var(--border);
}

thead {
  background: var(--surface-subtle);
}

tbody tr:last-child > * {
  border-bottom: none;
}

th span {
  display: block;
  font-weight: 400;
}

.metrics {
  display: grid;
  gap: 1px;
  margin-top: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--border);
}

.metrics div {
  display: grid;
  grid-template-columns: minmax(100px, auto) 1fr;
  gap: 8px 12px;
  background: var(--surface-subtle);
  padding: 10px 12px;
  font-size: 13px;
}

dt {
  font-weight: 650;
}

dd {
  color: var(--text-secondary);
}

@media (max-width: 480px) {
  .metrics div {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}
</style>
