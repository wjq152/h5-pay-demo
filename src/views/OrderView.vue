<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import LogisticsTimeline from '@/components/order/LogisticsTimeline.vue'
import PriceSummary from '@/components/order/PriceSummary.vue'
import ProductMedia from '@/components/product/ProductMedia.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useToast } from '@/composables/useToast'
import { useOrderStore } from '@/stores/orders'
import { formatStreet } from '@/utils/address'
import { formatYuanShort } from '@/utils/money'

const route = useRoute()
const router = useRouter()
const orders = useOrderStore()
const toast = useToast()

const order = computed(() => orders.getById(String(route.params.id)))
const goodsTotal = computed(
  () => order.value?.items.reduce((sum, item) => sum + item.price * item.qty, 0) ?? 0,
)

function confirmReceive() {
  if (!order.value) return
  orders.markDone(order.value.id)
}

function goPay() {
  if (!order.value) return
  router.push({ name: 'pay', params: { orderId: order.value.id } })
}
</script>

<template>
  <div v-if="order" class="page">
    <AppHeader title="订单详情" back-to="/me" />
    <div class="scroll">
      <section class="block">
        <span class="tag">{{ orders.statusLabel(order.status) }}</span>
        <h1 v-if="order.status === 'shipping'" class="headline">预计明日送达</h1>
        <h1 v-else-if="order.status === 'unpaid'" class="headline">等待支付</h1>
        <h1 v-else class="headline">已完成</h1>
        <p v-if="order.trackingNo" class="gold">顺丰 · {{ order.trackingNo }}</p>
      </section>
      <LogisticsTimeline v-if="order.logistics.length" :events="order.logistics" />
      <section class="block">
        <div class="muted">收货地址</div>
        <div class="strong">{{ order.address.name }}　{{ order.address.phone }}</div>
        <div class="muted">{{ formatStreet(order.address) }}</div>
      </section>
      <article v-for="item in order.items" :key="`${item.productId}-${item.skuId}`" class="row">
        <ProductMedia :kind="item.thumb" :tint="item.tint" size="mini" />
        <div class="info">
          <div class="pname">{{ item.name }}</div>
          <div class="muted">{{ item.skuLabel }}　×{{ item.qty }}</div>
        </div>
        <div class="price tabular">{{ formatYuanShort(item.price) }}</div>
      </article>
      <PriceSummary :goods-total="goodsTotal" :freight="order.freight" :payable="goodsTotal" />
    </div>
    <div v-if="order.status !== 'done'" class="foot">
      <button
        v-if="order.status === 'shipping'"
        class="ghost"
        type="button"
        @click="toast.show('演示环境暂无客服')"
      >
        联系客服
      </button>
      <AppButton v-if="order.status === 'unpaid'" @click="goPay">去支付</AppButton>
      <AppButton v-else @click="confirmReceive">确认收货</AppButton>
    </div>
  </div>
  <div v-else class="page">
    <AppHeader back-to="/me" />
    <p class="missing">订单不存在</p>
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
  overflow: auto;
}

.block,
.row {
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.tag {
  display: inline-block;
  font-size: 11px;
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 2px 6px;
  margin-bottom: 8px;
}

.headline {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}

.gold {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--gold);
}

.muted {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.strong {
  margin-top: 6px;
  font-weight: 600;
}

.info {
  flex: 1;
}

.pname {
  font-family: var(--font-serif);
  font-weight: 600;
}

.price {
  font-weight: 700;
  color: var(--cta);
}

.foot {
  display: flex;
  border-top: 1px solid var(--line);
  padding-bottom: env(safe-area-inset-bottom);
}

.ghost {
  flex: 1;
  height: 52px;
  font-size: 15px;
  font-weight: 600;
}

.foot :deep(.btn) {
  flex: 1.2;
  height: 52px;
  min-width: 0;
  width: auto;
}

.missing {
  padding: 48px 16px;
  text-align: center;
  color: var(--muted);
}
</style>
