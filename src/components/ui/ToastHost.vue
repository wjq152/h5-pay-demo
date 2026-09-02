<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { message } = useToast()
</script>

<template>
  <div v-if="message" class="toast" role="status" aria-live="polite">
    {{ message }}
  </div>
</template>

<style scoped>
.toast {
  position: absolute;
  left: 50%;
  bottom: 96px;
  transform: translateX(-50%);
  z-index: var(--z-toast);
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  padding: 10px 16px;
  max-width: calc(100% - 48px);
  pointer-events: none;
}
</style>
