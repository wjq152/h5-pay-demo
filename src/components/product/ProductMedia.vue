<script setup lang="ts">
import ProductThumb from '@/components/product/ProductThumb.vue'
import type { ThumbKind } from '@/types'

defineProps<{
  kind: ThumbKind
  tint: string
  size?: 'card' | 'hero' | 'mini'
}>()
</script>

<template>
  <div class="thumb" :class="size ?? 'card'" :style="{ background: tint }">
    <ProductThumb :kind="kind" />
  </div>
</template>

<style scoped>
.thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink);
}

.card {
  aspect-ratio: 1;
  width: 100%;
  padding: 16px;
}

.hero {
  aspect-ratio: 1;
  width: 100%;
  padding: 40px;
  border-bottom: 1px solid var(--line);
}

.mini {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
}
</style>
