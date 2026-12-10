<script setup>
import { ref } from 'vue'
import { colorGroups } from '../../data/websiteStandards.js'
import StandardsLayoutDiagram from './StandardsLayoutDiagram.vue'
import StandardsTypeSpecimens from './StandardsTypeSpecimens.vue'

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

    <StandardsTypeSpecimens />
    <StandardsLayoutDiagram />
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

.subheading p {
  margin-block: 4px 12px;
  color: var(--text-muted);
  font-size: 13px;
}

.colors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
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

.colors p {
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

</style>
