<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ProductMedia from '@/components/product/ProductMedia.vue'
import type { Order } from '@/types'
import { formatYuan } from '@/utils/money'
import { useOrderStore } from '@/stores/orders'

const props = defineProps<{
  order: Order
}>()

const orders = useOrderStore()
const first = computed(() => props.order.items[0])
const extra = computed(() => props.order.items.length - 1)
const payable = computed(() =>
  props.order.items.reduce((sum, item) => sum + item.price * item.qty, 0),
)
</script>

<template>
  <RouterLink class="card" :to="{ name: 'order', params: { id: order.id } }">
    <div class="top">
      <span class="id">{{ order.id }}</span>
      <span class="tag">{{ orders.statusLabel(order.status) }}</span>
    </div>
    <div v-if="first" class="mid">
      <ProductMedia :kind="first.thumb" :tint="first.tint" size="mini" />
      <div class="info">
        <div class="name">{{ first.name }}</div>
        <div class="sub">
          {{ first.skuLabel }} ×{{ first.qty }}
          <span v-if="extra > 0"> 等 {{ order.items.length }} 件</span>
        </div>
      </div>
      <div class="price tabular">{{ formatYuan(payable) }}</div>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  display: block;
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
}

.card:active {
  background: var(--paper-2);
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.id {
  font-size: 12px;
  color: var(--muted);
}

.tag {
  font-size: 11px;
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 2px 6px;
}

.price {
  font-weight: 700;
  font-size: 14px;
  color: var(--cta);
}

.mid {
  display: flex;
  gap: 12px;
  align-items: center;
}

.info {
  flex: 1;
  min-width: 0;
}

.name {
  font-family: var(--font-serif);
  font-weight: 600;
}

.sub {
  margin-top: 4px;
  font-size: 12px;
  color: var(--muted);
}
</style>
