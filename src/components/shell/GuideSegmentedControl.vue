<script setup>
defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true },
  modelValue: { type: String, required: true }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="segmented" role="group" :aria-label="label">
    <button
      v-for="option in options"
      :key="option.id"
      type="button"
      :aria-pressed="modelValue === option.id"
      @click="$emit('update:modelValue', option.id)"
    >
      <component v-if="option.icon" :is="option.icon" :size="15" aria-hidden="true" />
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.segmented {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface-soft);
}

button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  padding-inline: 9px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

button:hover {
  color: var(--primary-hover);
}

button[aria-pressed="true"] {
  border-color: var(--border);
  background: var(--surface);
  color: var(--primary-hover);
  font-weight: 650;
}
</style>
