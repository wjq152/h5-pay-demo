<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import CategoryPills from '@/components/product/CategoryPills.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import { STORE_NAME } from '@/config/store'
import { PRODUCTS } from '@/data/catalog'
import type { CategoryId } from '@/types'

const category = shallowRef<CategoryId>('all')

const products = computed(() =>
  category.value === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((item) => item.category === category.value),
)
</script>

<template>
  <div class="page">
    <header class="head">
      <h1 class="brand">{{ STORE_NAME }}</h1>
    </header>
    <CategoryPills v-model="category" />
    <ProductGrid :products="products" />
  </div>
</template>

<style scoped>
.page {
  flex: 1;
}

.head {
  height: calc(var(--header-h) + env(safe-area-inset-top));
  padding: env(safe-area-inset-top) 16px 0;
  display: flex;
  align-items: center;
  background: var(--sign);
  color: #fff;
}

.brand {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.2em;
}
</style>
