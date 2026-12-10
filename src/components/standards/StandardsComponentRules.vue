<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import { componentRuleGroups } from '../../data/websiteStandards.js'
</script>

<template>
  <div class="rule-groups">
    <div v-for="group in componentRuleGroups" :key="group.title" class="rule-group">
      <h3>{{ group.title }}</h3>
      <ul>
        <li v-for="rule in group.rules" :key="rule.name">
          <div>
            <strong>{{ rule.name }}</strong>
            <code>{{ rule.code }}</code>
          </div>
          <p>{{ rule.detail }}</p>
          <a
            v-if="rule.example"
            :href="'../#' + rule.example"
            :aria-label="'查看' + rule.name + '相关示例 ' + rule.example"
          >
            {{ rule.example }}
            <ArrowUpRight :size="14" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.rule-groups {
  display: grid;
  gap: 12px;
  container-type: inline-size;
}

.rule-group {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

h3 {
  padding: 10px 14px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: var(--surface-soft);
  font-size: 14px;
}

ul {
  list-style: none;
}

li {
  display: grid;
  grid-template-columns: minmax(0, 200px) minmax(0, 1fr) auto;
  align-items: center;
  gap: 4px 14px;
  padding: 10px 14px;
  font-size: 13px;
}

li + li {
  border-block-start: 1px solid var(--border);
}

code {
  display: block;
  color: var(--text-muted);
  font-size: 12px;
  overflow-wrap: anywhere;
}

p {
  color: var(--text-secondary);
}

a {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 4px;
  min-height: 30px;
  padding-inline: 7px;
  border-radius: var(--radius-sm);
  color: var(--primary-hover);
  font-weight: 600;
  text-decoration: none;
}

a:hover {
  background: var(--primary-soft);
}

a:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

@container (max-width: 550px) {
  li {
    grid-template-columns: minmax(0, 1fr);
  }

  a {
    padding-inline-start: 0;
  }
}
</style>
