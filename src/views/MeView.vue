<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AddressCard from '@/components/address/AddressCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import OrderListItem from '@/components/order/OrderListItem.vue'
import { storeToRefs } from 'pinia'
import { useAddressStore } from '@/stores/address'
import { useOrderStore } from '@/stores/orders'

const router = useRouter()
const orders = useOrderStore()
const addressStore = useAddressStore()
const { list } = storeToRefs(orders)
const { current: address } = storeToRefs(addressStore)

const displayName = computed(() => address.value.name.trim() || '未设置姓名')

function editAddress() {
  router.push({ name: 'address', query: { from: 'me' } })
}
</script>

<template>
  <div class="page">
    <header class="head">
      <div>
        <div class="brand">墨野</div>
        <div class="user">{{ displayName }}</div>
      </div>
      <div class="muted">演示账号</div>
    </header>
    <AddressCard :address="address" @click="editAddress" />
    <h2 class="section">我的订单</h2>
    <EmptyState
      v-if="list.length === 0"
      title="还没有订单"
      action-label="去选一件"
      @action="router.push({ name: 'home' })"
    />
    <OrderListItem v-for="order in list" :key="order.id" :order="order" />
  </div>
</template>

<style scoped>
.page {
  flex: 1;
}

.head {
  padding: calc(16px + env(safe-area-inset-top)) 16px 16px;
  border-bottom: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.brand {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.user {
  margin-top: 6px;
  font-weight: 600;
}

.muted {
  font-size: 12px;
  color: var(--muted);
}

.section {
  margin: 0;
  padding: 16px 16px 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
}
</style>
