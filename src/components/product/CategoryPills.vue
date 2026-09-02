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
  gap: 8px;
  padding: 12px 16px;
  overflow-x: auto;
}

.pill {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--line);
  font-size: 12px;
  white-space: nowrap;
  min-width: 44px;
}

.pill.on {
  background: var(--ink);
  color: #fff;
  border-color: var(--ink);
}
</style>
