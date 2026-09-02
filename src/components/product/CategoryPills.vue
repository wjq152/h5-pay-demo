<script setup lang="ts">
import { CATEGORIES } from '@/data/catalog'
import type { CategoryId } from '@/types'

defineProps<{
  modelValue: CategoryId
}>()

const emit = defineEmits<{
  'update:modelValue': [value: CategoryId]
}>()
</script>

<template>
  <div class="pills" role="tablist" aria-label="商品分类">
    <button
      v-for="item in CATEGORIES"
      :key="item.id"
      class="pill"
      type="button"
      role="tab"
      :class="{ on: modelValue === item.id }"
      :aria-selected="modelValue === item.id"
      @click="emit('update:modelValue', item.id)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<style scoped>
.pills {
  display: flex;
  gap: 18px;
  padding: 10px 16px 0;
  overflow-x: auto;
  background: var(--card);
  border-bottom: 1px solid var(--line);
}

.pill {
  height: auto;
  padding: 8px 0 10px;
  border: 0;
  font-size: 14px;
  white-space: nowrap;
  min-width: 44px;
  color: var(--muted);
  background: transparent;
}

.pill.on {
  color: var(--cta);
  font-weight: 700;
  box-shadow: inset 0 -2px 0 var(--cta);
}
</style>
