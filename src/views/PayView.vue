<script setup lang="ts">
import { computed, onMounted, shallowRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import PriceSummary from '@/components/order/PriceSummary.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useOrderStore } from '@/stores/orders'
import { formatYuan } from '@/utils/money'

const route = useRoute()
const router = useRouter()
const orders = useOrderStore()
const paying = shallowRef(false)

const order = computed(() => orders.getById(String(route.params.orderId)))
const goodsTotal = computed(
  () => order.value?.items.reduce((sum, item) => sum + item.price * item.qty, 0) ?? 0,
)

onMounted(() => {
  const current = order.value
  if (!current) {
    router.replace({ name: 'me' })
    return
  }
  if (current.status !== 'unpaid') {
    router.replace({ name: 'order', params: { id: current.id } })
  }
})

async function pay() {
  if (!order.value || paying.value) return
  paying.value = true
  await new Promise((resolve) => window.setTimeout(resolve, 900))
  orders.markPaid(order.value.id)
  paying.value = false
  router.replace({ name: 'order', params: { id: order.value.id } })
}
</script>

<template>
  <div v-if="order" class="page">
    <AppHeader title="收银台" :back-to="`/order/${order.id}`" />
    <div class="scroll">
      <section class="hero">
        <div class="muted">应付金额</div>
        <div class="amount tabular">{{ formatYuan(goodsTotal) }}</div>
      </section>
      <section class="method">
        <div>
          <div class="muted">支付方式</div>
          <div class="name">模拟微信支付</div>
        </div>
        <span class="check" aria-hidden="true" />
      </section>
      <PriceSummary :goods-total="goodsTotal" :freight="order.freight" :payable="goodsTotal" />
      <p class="note">演示环境不会产生真实扣款。</p>
    </div>
    <div class="foot">
      <AppButton :loading="paying" @click="pay">确认支付</AppButton>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.scroll {
  flex: 1;
}

.hero {
  padding: 28px 16px 20px;
  border-bottom: 1px solid var(--line);
}

.amount {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--cta);
}

.method {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.muted {
  font-size: 13px;
  color: var(--muted);
}

.name {
  margin-top: 4px;
  font-weight: 500;
}

.check {
  width: 16px;
  height: 16px;
  background: var(--cta);
}

.note {
  margin: 0;
  padding: 8px 16px 24px;
  font-size: 12px;
  color: var(--muted);
}

.foot {
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--line);
}

.foot :deep(.btn) {
  width: 100%;
}
</style>
