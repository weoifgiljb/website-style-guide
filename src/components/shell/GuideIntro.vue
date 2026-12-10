<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true }
})
</script>

<template>
  <div class="guide-intro">
    <div class="container intro-inner">
      <div>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>

      <slot />
    </div>
  </div>
</template>

<style scoped>
.guide-intro {
  padding: 32px var(--guide-gutter);
  border-block-end: 1px solid var(--border);
  background: linear-gradient(145deg, var(--surface), var(--primary-soft));
  color: var(--text);
}

.intro-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px 24px;
}

.intro-inner > div {
  min-width: 0;
}

h1 {
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 750;
  line-height: 1.2;
}

p {
  margin-block-start: 8px;
  max-width: 45rem;
  color: var(--text-muted);
  font-size: 14px;
}

@media (max-width: 640px) {
  .guide-intro {
    padding-block: 22px;
  }
}
</style>
