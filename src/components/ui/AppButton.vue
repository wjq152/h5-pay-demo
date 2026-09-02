<script setup lang="ts">
defineProps<{
  loading?: boolean
  disabled?: boolean
}>()
</script>

<template>
  <button class="btn" type="button" :disabled="disabled || loading">
    <span v-if="loading">处理中</span>
    <slot v-else />
  </button>
</template>

<style scoped>
.btn {
  height: 48px;
  min-width: 132px;
  padding: 0 18px;
  background: var(--cta);
  color: var(--on-cta);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.btn:active:not(:disabled) {
  transform: scale(0.97);
  transition: transform var(--dur) var(--ease);
}
</style>
