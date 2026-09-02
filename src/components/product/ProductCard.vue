<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductMedia from '@/components/product/ProductMedia.vue'
import type { Product } from '@/types'
import { formatYuanShort } from '@/utils/money'

defineProps<{
  product: Product
}>()
</script>

<template>
  <RouterLink class="card" :to="{ name: 'product', params: { id: product.id } }">
    <ProductMedia :kind="product.thumb" :tint="product.tint" />
    <div class="meta">
      <div class="name">{{ product.name }}</div>
      <div class="price tabular">{{ formatYuanShort(product.price) }}</div>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: block;
  padding: 16px;
  background: var(--card);
  border: 1px solid var(--line);
}

.card:active {
  transform: scale(0.98);
  transition: transform var(--dur) var(--ease);
}

.meta {
  padding: 10px 2px 2px;
}

.name {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 600;
}

.price {
  margin-top: 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--cta);
}
</style>
