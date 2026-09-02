<script setup lang="ts">
import ProductCard from '@/components/product/ProductCard.vue'
import type { Product } from '@/types'

defineProps<{
  products: Product[]
}>()
</script>

<template>
  <div class="grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 4px 16px 24px;
}
</style>
