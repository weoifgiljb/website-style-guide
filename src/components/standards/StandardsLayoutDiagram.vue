<script setup>
import { computed, ref } from 'vue'
import GuideSegmentedControl from '../shell/GuideSegmentedControl.vue'
import { standardsPhoto } from '../../data/standardsPhotos.js'
import { containerWidths, sectionSpacing, cornerRadii } from '../../data/websiteStandards.js'

const selected = ref(containerWidths[0].id)
const container = computed(() => containerWidths.find((option) => option.id === selected.value))
</script>

<template>
  <section class="layout" aria-labelledby="layout-diagram-title">
    <h3 id="layout-diagram-title">宽度、留白与圆角</h3>

    <section class="panel">
      <div class="panel-header">
        <h4>容器宽度</h4>
        <GuideSegmentedControl v-model="selected" label="容器宽度示例" :options="containerWidths" />
      </div>
      <figure class="width-example">
        <img :src="standardsPhoto(container.id)" :alt="container.label + '的官网实拍'" loading="lazy" />
        <figcaption class="width-marker" aria-live="polite">
          <span>{{ container.label }}最大 {{ container.width }}px</span>
        </figcaption>
      </figure>
    </section>

    <section class="panel">
      <h4>区块留白</h4>
      <div class="spacing-examples">
        <figure v-for="device in sectionSpacing" :key="device.photo">
          <figcaption>{{ device.label }}品牌墙</figcaption>
          <div
            class="spacing-photo"
            :style="{
              '--side': device.sidePadding / device.width * 100 + '%',
              '--top': device.topPadding / device.height * 100 + '%'
            }"
          >
            <img
              :src="standardsPhoto(device.photo)"
              :alt="device.label + '品牌墙官网实拍，蓝色标出上方留白和两侧安全边距'"
              :width="device.width"
              :height="device.height"
              loading="lazy"
            />
            <span class="vertical-space" aria-hidden="true"></span>
            <span class="sides" aria-hidden="true"></span>
            <span class="vertical-value">上下 {{ device.vertical }}</span>
            <span class="side-value">左右 {{ device.horizontal }}</span>
          </div>
        </figure>
      </div>
    </section>

    <section class="panel">
      <h4>圆角实样</h4>
      <ul class="corner-examples">
        <li v-for="sample in cornerRadii" :key="sample.kind" :class="sample.kind">
          <strong>{{ sample.label }}</strong>
          <div class="shapes">
            <figure v-for="radius in sample.values" :key="radius">
              <div class="shape" :style="{ borderRadius: radius + 'px' }" aria-hidden="true">
                <span v-if="sample.kind === 'primary' || sample.kind === 'inverse'">开启免费试用</span>
                <template v-else>
                  <span class="shape-image"></span>
                  <span class="shape-line"></span>
                  <span class="shape-line short"></span>
                </template>
              </div>
              <figcaption>{{ radius }}px</figcaption>
            </figure>
          </div>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 10px;
  container-type: inline-size;
}

.panel {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

h4 {
  font-size: 14px;
  margin-block-end: 8px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  margin-block-end: 10px;
}

.panel-header h4 {
  margin: 0;
}

.width-example,
.spacing-photo {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.width-example {
  padding-block-start: 32px;
  background: var(--primary-soft);
}

img {
  display: block;
  width: 100%;
  height: auto;
}

.width-example img {
  max-height: 320px;
  object-fit: cover;
  object-position: center top;
}

.width-marker {
  position: absolute;
  inset: 12px 8px auto;
  display: grid;
  place-items: center;
  height: 12px;
  border-inline: 1px solid var(--primary);
  background: linear-gradient(var(--primary), var(--primary)) center / 100% 1px no-repeat;
}

.width-marker span,
.vertical-value,
.side-value {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font-size: 12px;
  font-weight: 650;
}

.spacing-examples {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 230px);
  align-items: start;
  gap: 10px;
}

.spacing-examples figcaption {
  margin-block-end: 5px;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 650;
}

.vertical-space,
.sides {
  position: absolute;
  pointer-events: none;
  background: rgb(37 99 235 / 11%);
}

.vertical-space {
  inset: 0 0 auto;
  height: var(--top);
  border-block-end: 1px dashed var(--primary);
}

.sides {
  inset: 0 auto 0 0;
  width: var(--side);
  border-inline-end: 1px dashed var(--primary);
}

.spacing-photo::after {
  content: '';
  position: absolute;
  inset: 0 0 0 auto;
  width: var(--side);
  border-inline-start: 1px dashed var(--primary);
  background: rgb(37 99 235 / 11%);
  pointer-events: none;
}

.vertical-value {
  position: absolute;
  inset-block-start: 4px;
  inset-inline-end: calc(var(--side) + 6px);
}

.side-value {
  position: absolute;
  inset-block-end: 5px;
  inset-inline-start: calc(var(--side) + 4px);
}

.corner-examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 244px), 1fr));
  gap: 8px;
  list-style: none;
}

.corner-examples > li {
  padding: 9px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  font-size: 13px;
}

.shapes {
  display: flex;
  justify-content: center;
  gap: 8px;
  min-height: 126px;
  padding-top: 6px;
}

.shapes figure {
  width: min(100%, 108px);
  align-content: end;
  text-align: center;
}

.shapes figcaption {
  margin-block-start: 3px;
  color: var(--primary-hover);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.shape {
  display: grid;
  justify-items: start;
  align-content: center;
  gap: 5px;
  overflow: hidden;
  height: 96px;
  padding: 12px;
  border: 1px solid #91aeda;
  background: #dbeafe;
}

.shape-image {
  display: block;
  width: 100%;
  height: 28px;
  border-radius: 4px;
  background: #a8c9f8;
}

.shape-line {
  display: block;
  width: 80%;
  height: 3px;
  border-radius: 3px;
  background: currentColor;
  color: #527ab8;
}

.shape-line.short {
  width: 52%;
}

.primary .shapes figure,
.inverse .shapes figure,
.banner .shapes figure {
  width: min(100%, 190px);
}

.primary .shape,
.inverse .shape {
  min-height: 54px;
  height: auto;
  justify-items: center;
  color: #fff;
  background: #1d4ed8;
  font-weight: 650;
}

.inverse .shapes {
  border-radius: 6px;
  background: #112651;
}

.inverse .shape {
  min-height: 60px;
  background: #fff;
  color: #1d4ed8;
}

.inverse figcaption {
  color: #dbeafe;
}

.banner .shape,
.legacy .shape {
  background: linear-gradient(145deg, #111d3c, #2458db);
  border-color: #577cb9;
}

.banner .shape-image,
.legacy .shape-image {
  background: #759cdb;
}

.banner .shape-line,
.legacy .shape-line {
  color: #fff;
}

.legacy .shape {
  background: #0d111a;
}

@container (max-width: 590px) {
  .spacing-examples {
    grid-template-columns: minmax(0, 1fr);
  }

  .spacing-examples figure:last-child {
    width: min(100%, 280px);
  }
}
</style>
