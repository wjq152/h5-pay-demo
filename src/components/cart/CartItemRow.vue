<script setup lang="ts">
import QtyStepper from '@/components/cart/QtyStepper.vue'
import ProductMedia from '@/components/product/ProductMedia.vue'
import type { Product, Sku } from '@/types'
import { formatYuanShort } from '@/utils/money'

defineProps<{
  product: Product
  sku: Sku
  qty: number
  selected: boolean
}>()

const emit = defineEmits<{
  toggle: []
  'update:qty': [value: number]
}>()
</script>

<template>
  <article class="row">
    <button
      class="check"
      type="button"
      :class="{ on: selected }"
      :aria-pressed="selected"
      :aria-label="selected ? '取消选择' : '选择商品'"
      @click="emit('toggle')"
    />
    <ProductMedia :kind="product.thumb" :tint="product.tint" size="mini" />
    <div class="info">
      <div class="name">{{ product.name }}</div>
      <div class="sku">{{ sku.label }}</div>
      <div class="foot">
        <span class="price tabular">{{ formatYuanShort(product.price) }}</span>
        <QtyStepper :model-value="qty" @update:model-value="emit('update:qty', $event)" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.row {
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  align-items: flex-start;
}

.check {
  width: 44px;
  height: 44px;
  margin-top: 14px;
  margin-left: -8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.check::after {
  content: '';
  width: 18px;
  height: 18px;
  border: 1px solid var(--cta);
}

.check.on::after {
  background: var(--cta);
}

.info {
  flex: 1;
  min-width: 0;
}

.name {
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 600;
}

.sku {
  margin-top: 4px;
  font-size: 12px;
  color: var(--muted);
}

.foot {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.price {
  font-weight: 700;
  color: var(--cta);
}
</style>
