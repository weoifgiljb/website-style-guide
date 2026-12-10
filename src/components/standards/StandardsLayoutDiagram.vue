<script setup>
import { MoveHorizontal, MoveVertical } from 'lucide-vue-next'
import { containerWidths, sectionSpacing, cornerRadii } from '../../data/websiteStandards.js'

const maxWidth = Math.max(...containerWidths.map(({ width }) => width))
</script>

<template>
  <section class="layout" aria-labelledby="layout-diagram-title">
    <h3 id="layout-diagram-title">宽度、留白与圆角</h3>
    <div class="diagrams">
      <figure class="diagram">
        <figcaption>容器上限</figcaption>
        <ul class="widths">
          <li v-for="{ label, width } in containerWidths" :key="label">
            <span class="width-label">{{ label }} <strong>{{ width }}px</strong></span>
            <div class="width-track" aria-hidden="true">
              <span :style="{ width: (width / maxWidth * 100) + '%' }"></span>
            </div>
          </li>
        </ul>
      </figure>

      <figure class="diagram">
        <figcaption>区块留白</figcaption>
        <ul class="spacing">
          <li v-for="device in sectionSpacing" :key="device.id" :class="device.id">
            <strong>{{ device.label }}</strong>
            <div class="device" aria-hidden="true">
              <div class="device-content"><i></i><i></i><i></i></div>
              <span class="horizontal-marker"></span>
              <span class="vertical-marker"></span>
            </div>
            <dl class="measurements">
              <div>
                <dt><MoveHorizontal :size="15" aria-hidden="true" /><span class="visually-hidden">左右安全边距</span></dt>
                <dd>{{ device.horizontal }}</dd>
              </div>
              <div>
                <dt><MoveVertical :size="15" aria-hidden="true" /><span class="visually-hidden">区块上下留白</span></dt>
                <dd>{{ device.vertical }}</dd>
              </div>
            </dl>
          </li>
        </ul>
      </figure>

      <figure class="diagram radius">
        <figcaption>圆角</figcaption>
        <ul class="corners">
          <li v-for="{ label, radius, min } in cornerRadii" :key="label">
            <div class="corner-grid" aria-hidden="true">
              <span v-if="min" class="corner min" :style="{ borderTopLeftRadius: min + 'px' }"></span>
              <span class="corner" :style="{ borderTopLeftRadius: radius + 'px' }"></span>
            </div>
            <span class="corner-label">{{ label }} <strong>{{ min ? min + '–' : '' }}{{ radius }}px</strong></span>
          </li>
        </ul>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.layout {
  container-type: inline-size;
}

.diagrams {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.diagram {
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
}

.diagram figcaption {
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 700;
}

.diagram ul {
  list-style: none;
}

.widths {
  display: grid;
  gap: 7px;
}

.width-label {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0 8px;
  color: var(--text-secondary);
  font-size: 13px;
}

.diagram strong {
  color: var(--primary-hover);
  font-variant-numeric: tabular-nums;
}

.width-track {
  position: relative;
  display: grid;
  justify-items: center;
  margin-top: 3px;
  border-radius: 3px;
  background: #e8edf5;
}

.width-track::after {
  content: '';
  position: absolute;
  inset: 0 auto 0 50%;
  border-inline-start: 1px solid #93b5ef;
}

.width-track span {
  height: 9px;
  border-inline: 2px solid #3b72d9;
  border-radius: 3px;
  background: #bfdbfe;
}

.spacing {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
  font-size: 13px;
  text-align: center;
}

.spacing li {
  display: grid;
  justify-items: center;
  gap: 7px;
}

.device {
  --side-gap: 21%;
  --block-gap: 22%;
  position: relative;
  width: min(100%, 152px);
  height: 86px;
  border: 1px solid #a5b9d9;
  border-radius: 6px;
  background: #edf4ff;
}

.mobile .device {
  --side-gap: 18%;
  --block-gap: 17%;
  width: min(100%, 69px);
  border-radius: 10px;
}

.device-content {
  position: absolute;
  inset: var(--block-gap) var(--side-gap);
  display: grid;
  align-content: center;
  gap: 4px;
  padding: 6px;
  border: 1px solid #8eb7ed;
  border-radius: 3px;
  background: #fff;
}

.device-content i {
  height: 3px;
  border-radius: 2px;
  background: #dbeafe;
}

.device-content i:first-child {
  width: 65%;
  background: #75a6ee;
}

.device-content i:last-child {
  width: 83%;
}

.horizontal-marker, .vertical-marker {
  position: absolute;
  color: #3268cc;
}

.horizontal-marker {
  inset: 50% auto auto 2px;
  width: calc(var(--side-gap) - 3px);
  height: 6px;
  transform: translateY(-50%);
  border-inline: 1px solid;
  background: linear-gradient(currentColor, currentColor) center / 100% 1px no-repeat;
}

.vertical-marker {
  inset: 2px auto auto 50%;
  width: 6px;
  height: calc(var(--block-gap) - 3px);
  transform: translateX(-50%);
  border-block: 1px solid;
  background: linear-gradient(currentColor, currentColor) center / 1px 100% no-repeat;
}

.measurements {
  display: grid;
  gap: 2px;
  text-align: left;
}

.measurements div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.measurements dt {
  display: inline-flex;
  color: var(--primary-hover);
}

.measurements dd {
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

.radius {
  grid-column: 1 / -1;
}

.corners {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 99px), 1fr));
  gap: 6px;
}

.corners li {
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface);
}

.corner-grid {
  position: relative;
  height: 64px;
  overflow: hidden;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(#e3edfc 1px, transparent 1px),
    linear-gradient(90deg, #e3edfc 1px, transparent 1px), #f5f9ff;
  background-size: 8px 8px;
}

.corner {
  position: absolute;
  inset: 8px 0 0 8px;
  border: 2px solid #4a85e0;
  border-width: 2px 0 0 2px;
  background: #dbeafe;
}

.corner.min {
  background: transparent;
  border-color: #7a9ed5;
  border-style: dashed;
}

.corner-label {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0 6px;
  padding: 5px 6px;
  color: var(--text-secondary);
  font-size: 12px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@container (max-width: 595px) {
  .diagrams {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
