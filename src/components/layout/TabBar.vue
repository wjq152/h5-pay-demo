<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { House, ShoppingBag, User } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const cart = useCartStore()
const { count } = storeToRefs(cart)

const items = computed(() => [
  { name: 'home', to: '/', label: '首页', icon: House },
  { name: 'cart', to: '/cart', label: '购物车', icon: ShoppingBag, badge: count.value },
  { name: 'me', to: '/me', label: '我的', icon: User },
])
</script>

<template>
  <nav class="bar" aria-label="主导航">
    <RouterLink
      v-for="item in items"
      :key="item.name"
      :to="item.to"
      class="item"
      :class="{ on: route.name === item.name }"
    >
      <span class="icon-wrap">
        <component :is="item.icon" :size="22" :stroke-width="1.6" />
        <span v-if="item.badge" class="badge tabular">{{ item.badge > 99 ? '99+' : item.badge }}</span>
      </span>
      {{ item.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.bar {
  flex-shrink: 0;
  height: calc(var(--tab-h) + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--line);
  background: var(--paper);
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}

.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 10px;
  color: var(--muted);
  min-height: var(--tab-h);
}

.item.on {
  color: var(--ink);
  font-weight: 600;
}

.icon-wrap {
  position: relative;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: var(--ink);
  color: #fff;
  font-size: 10px;
  line-height: 16px;
  text-align: center;
}
</style>
