<script setup lang="ts">
import type { ThumbKind } from '@/types'

defineProps<{
  kind: ThumbKind
}>()
</script>

<template>
  <svg
    v-if="kind === 'bowl'"
    class="mark"
    viewBox="0 0 72 48"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="36" cy="18" rx="22" ry="8" stroke="currentColor" stroke-width="1.2" />
    <path d="M14 18v10c0 6 10 11 22 11s22-5 22-11V18" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else-if="kind === 'cup'"
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <path d="M16 16h18v20c0 6-4 10-9 10s-9-4-9-10V16Z" stroke="currentColor" stroke-width="1.2" />
    <path d="M34 20h6c3 0 6 3 6 6s-3 6-6 6h-6" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else-if="kind === 'bag'"
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <rect x="14" y="10" width="28" height="36" stroke="currentColor" stroke-width="1.2" />
    <path d="M14 18h28M22 10c0-6 12-6 12 0" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else-if="kind === 'shirt'"
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M18 46V22h20v24M18 22c0-8 20-8 20 0M14 24l4-2M42 24l-4-2"
      stroke="currentColor"
      stroke-width="1.2"
    />
  </svg>
  <svg
    v-else-if="kind === 'burner'"
    class="mark"
    viewBox="0 0 40 56"
    fill="none"
    aria-hidden="true"
  >
    <rect x="14" y="8" width="12" height="40" stroke="currentColor" stroke-width="1.2" />
    <path d="M8 48h24M20 8V4" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else-if="kind === 'stick'"
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <path d="M18 46V12M28 46V8M38 46V16" stroke="currentColor" stroke-width="1.2" />
    <path d="M14 46h28" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else-if="kind === 'plate'"
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <ellipse cx="28" cy="28" rx="18" ry="10" stroke="currentColor" stroke-width="1.2" />
    <ellipse cx="28" cy="28" rx="10" ry="5" stroke="currentColor" stroke-width="1.2" />
  </svg>
  <svg
    v-else
    class="mark"
    viewBox="0 0 56 56"
    fill="none"
    aria-hidden="true"
  >
    <rect x="10" y="16" width="36" height="24" stroke="currentColor" stroke-width="1.2" />
    <path d="M10 24h36" stroke="currentColor" stroke-width="1.2" />
  </svg>
</template>

<style scoped>
.mark {
  width: 56%;
  height: 56%;
  color: var(--ink);
  opacity: 0.55;
}
</style>
