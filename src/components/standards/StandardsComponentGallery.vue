<script setup>
import { nextTick, ref } from 'vue'
import { ArrowUpRight, Maximize2, X } from 'lucide-vue-next'
import { componentImageGroups, componentNotes } from '../../data/websiteStandards.js'
import { standardsPhoto } from '../../data/standardsPhotos.js'

const dialog = ref(null)
const selected = ref(null)

async function showPhoto(example) {
  selected.value = example
  await nextTick()
  dialog.value.showModal()
}
</script>

<template>
  <div class="gallery">
    <div v-for="group in componentImageGroups" :key="group.title">
      <h3>{{ group.title }}</h3>
      <ul class="photos">
        <li v-for="example in group.images" :key="example.photo">
          <figure>
            <button
              type="button"
              class="photo"
              :class="{ dark: example.dark }"
              :aria-label="'放大' + example.name + '截图'"
              @click="showPhoto(example)"
            >
              <img :src="standardsPhoto(example.photo)" :alt="example.alt" loading="lazy" decoding="async" />
              <span class="zoom"><Maximize2 :size="16" aria-hidden="true" /></span>
            </button>
            <figcaption>
              <div class="caption">
                <strong>{{ example.name }}</strong>
                <a
                  v-if="example.example"
                  :href="'../#' + example.example"
                  :aria-label="'查看' + example.name + '相关示例 ' + example.example"
                >
                  {{ example.example }} <ArrowUpRight :size="14" aria-hidden="true" />
                </a>
              </div>
              <ul class="specs">
                <li v-for="spec in example.specs" :key="spec">{{ spec }}</li>
              </ul>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>

    <details class="notes">
      <summary>组件细则</summary>
      <dl>
        <div v-for="note in componentNotes" :key="note.name">
          <dt>{{ note.name }}</dt>
          <dd>{{ note.detail }}</dd>
        </div>
      </dl>
    </details>

    <dialog ref="dialog" aria-labelledby="gallery-photo-name" @close="selected = null">
      <template v-if="selected">
        <div class="photo-heading">
          <h3 id="gallery-photo-name">{{ selected.name }}</h3>
          <form method="dialog">
            <button type="submit" autofocus aria-label="关闭截图"><X :size="21" aria-hidden="true" /></button>
          </form>
        </div>
        <div class="full-photo">
          <img :src="standardsPhoto(selected.photo)" :alt="selected.alt" />
        </div>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: 18px;
  container-type: inline-size;
}

h3 {
  margin-block-end: 9px;
  font-size: 15px;
}

.photos,
.specs {
  list-style: none;
}

.photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

figure {
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.photo {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 0;
  border: 0;
  border-block-end: 1px solid var(--border);
  background: var(--surface-subtle);
  cursor: zoom-in;
}

.photo.dark {
  background: #04050a;
}

.photo img {
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: contain;
}

.photo:focus-visible {
  outline-offset: -3px;
}

.zoom {
  position: absolute;
  inset-block-start: 8px;
  inset-inline-end: 8px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface);
  color: var(--text-secondary);
}

figcaption {
  padding: 10px 12px 12px;
}

.caption,
.specs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 9px;
}

.caption {
  justify-content: space-between;
  font-size: 14px;
}

.caption a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--primary-hover);
  font-size: 12px;
  font-weight: 650;
  text-decoration: none;
}

.caption a:hover {
  text-decoration: underline;
}

.specs {
  margin-block-start: 5px;
}

.specs li {
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--surface-soft);
  color: var(--text-secondary);
  font-size: 12px;
}

.notes {
  color: var(--text-secondary);
  font-size: 13px;
}

.notes summary {
  width: fit-content;
  min-height: 32px;
  cursor: pointer;
}

.notes dl {
  display: grid;
  gap: 6px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
}

.notes dl div {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
}

.notes dt {
  font-weight: 650;
}

dialog {
  inset: 0;
  width: min(92vw, 1200px);
  max-height: 92dvh;
  margin: auto;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--text);
}

dialog::backdrop {
  background: rgb(15 23 42 / 78%);
}

.photo-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
}

.photo-heading h3 {
  margin: 0;
}

.photo-heading button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-subtle);
  color: var(--text);
  cursor: pointer;
}

.full-photo {
  max-height: calc(92dvh - 51px);
  overflow: auto;
}

.full-photo img {
  display: block;
  width: 100%;
  height: auto;
}

@container (max-width: 580px) {
  .photos {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
