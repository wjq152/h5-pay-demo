<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'

defineProps<{
  modelValue: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function change(current: number, delta: number) {
  emit('update:modelValue', Math.min(99, Math.max(1, current + delta)))
}
</script>

<template>
  <div class="stepper">
    <button
      class="btn"
      type="button"
      aria-label="减少数量"
      :disabled="modelValue <= 1"
      @click="change(modelValue, -1)"
    >
      <Minus :size="14" :stroke-width="1.8" />
    </button>
    <span class="num tabular">{{ modelValue }}</span>
    <button
      class="btn"
      type="button"
      aria-label="增加数量"
      :disabled="modelValue >= 99"
      @click="change(modelValue, 1)"
    >
      <Plus :size="14" :stroke-width="1.8" />
    </button>
  </div>
</template>

<style scoped>
.stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line);
  height: 32px;
}

.btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.num {
  min-width: 28px;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
}
</style>
