<script setup lang="ts">
import type { Sku } from '@/types'

defineProps<{
  skus: Sku[]
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="skus">
    <button
      v-for="sku in skus"
      :key="sku.id"
      class="sku"
      type="button"
      :class="{ on: modelValue === sku.id }"
      @click="emit('update:modelValue', sku.id)"
    >
      {{ sku.label }}
    </button>
  </div>
</template>

<style scoped>
.skus {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.sku {
  height: 36px;
  min-width: 44px;
  padding: 0 12px;
  border: 1px solid var(--line);
  font-size: 13px;
}

.sku.on {
  border-color: var(--cta);
  background: var(--cta);
  color: #fff;
}
</style>
