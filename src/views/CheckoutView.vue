<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AddressCard from '@/components/address/AddressCard.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import PriceSummary from '@/components/order/PriceSummary.vue'
import ProductMedia from '@/components/product/ProductMedia.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useOrderAmount } from '@/composables/useOrderAmount'
import { useToast } from '@/composables/useToast'
import { useAddressStore } from '@/stores/address'
import { useCartStore } from '@/stores/cart'
import { useCheckoutStore } from '@/stores/checkout'
import { useOrderStore } from '@/stores/orders'
import { cloneAddress } from '@/utils/address'
import { formatYuanShort } from '@/utils/money'
import { storeToRefs } from 'pinia'

const router = useRouter()
const toast = useToast()
const checkout = useCheckoutStore()
const cart = useCartStore()
const orders = useOrderStore()
const addressStore = useAddressStore()
const { current: address, complete } = storeToRefs(addressStore)
const { items, goodsTotal, freight, payable } = useOrderAmount(() => checkout.draft)

onMounted(() => {
  if (checkout.draft.length === 0) {
    router.replace({ name: 'cart' })
  }
})

function editAddress() {
  router.push({ name: 'address', query: { from: 'checkout' } })
}

function submit() {
  if (!complete.value) {
    toast.show('请先填写收货地址')
    editAddress()
    return
  }
  const draft = [...checkout.draft]
  const order = orders.createFromDraft(draft, cloneAddress(address.value))
  if (!order) return
  draft.forEach((line) => cart.remove(line.productId, line.skuId))
  checkout.clear()
  router.replace({ name: 'pay', params: { orderId: order.id } })
}
</script>

<template>
  <div class="page">
    <AppHeader title="确认订单" />
    <div class="scroll">
      <AddressCard :address="address" @click="editAddress" />
      <article v-for="item in items" :key="`${item.productId}-${item.skuId}`" class="row">
        <ProductMedia :kind="item.product.thumb" :tint="item.product.tint" size="mini" />
        <div class="info">
          <div class="pname">{{ item.product.name }}</div>
          <div class="muted">{{ item.sku.label }}　×{{ item.qty }}</div>
        </div>
        <div class="price tabular">{{ formatYuanShort(item.product.price) }}</div>
      </article>
      <PriceSummary :goods-total="goodsTotal" :freight="freight" :payable="payable" />
    </div>
    <div class="foot">
      <div>
        <div class="hint">合计</div>
        <div class="total tabular">{{ formatYuanShort(payable) }}</div>
      </div>
      <AppButton @click="submit">提交订单</AppButton>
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
  overflow: auto;
}

.row {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.muted {
  font-size: 13px;
  color: var(--muted);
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
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px 8px 16px;
  border-top: 1px solid var(--line);
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  background: var(--card);
}

.hint {
  font-size: 11px;
  color: var(--muted);
}

.total {
  font-size: 18px;
  font-weight: 700;
  color: var(--cta);
}
</style>
