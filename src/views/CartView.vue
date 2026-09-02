<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CartItemRow from '@/components/cart/CartItemRow.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { getProduct } from '@/data/catalog'
import { useCartStore } from '@/stores/cart'
import { useCheckoutStore } from '@/stores/checkout'
import { formatYuan } from '@/utils/money'

const router = useRouter()
const cart = useCartStore()
const checkout = useCheckoutStore()

const rows = computed(() =>
  cart.lines.flatMap((line) => {
    const product = getProduct(line.productId)
    if (!product) return []
    const sku = product.skus.find((item) => item.id === line.skuId) ?? product.skus[0]
    return [{ line, product, sku }]
  }),
)

function checkoutSelected() {
  if (cart.selectedLines.length === 0) return
  checkout.setDraft(
    cart.selectedLines.map((line) => ({
      productId: line.productId,
      skuId: line.skuId,
      qty: line.qty,
    })),
  )
  router.push({ name: 'checkout' })
}
</script>

<template>
  <div class="page">
    <header class="head">
      <h1 class="title">购物车</h1>
      <button
        v-if="rows.length"
        class="all"
        type="button"
        @click="cart.toggleAll(!cart.allSelected)"
      >
        {{ cart.allSelected ? '取消全选' : '全选' }}
      </button>
    </header>
    <EmptyState
      v-if="rows.length === 0"
      title="购物车是空的"
      action-label="去逛逛"
      @action="router.push({ name: 'home' })"
    />
    <div v-else class="list">
      <CartItemRow
        v-for="row in rows"
        :key="`${row.line.productId}-${row.line.skuId}`"
        :product="row.product"
        :sku="row.sku"
        :qty="row.line.qty"
        :selected="row.line.selected"
        @toggle="cart.toggle(row.line.productId, row.line.skuId)"
        @update:qty="cart.setQty(row.line.productId, row.line.skuId, $event)"
      />
    </div>
    <div v-if="rows.length" class="foot">
      <div>
        <div class="hint">合计</div>
        <div class="total tabular">{{ formatYuan(cart.selectedTotal) }}</div>
      </div>
      <AppButton :disabled="cart.selectedCount === 0" @click="checkoutSelected">
        去结算（{{ cart.selectedCount }}）
      </AppButton>
    </div>
  </div>
</template>

<style scoped>
.page {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.head {
  height: calc(var(--header-h) + env(safe-area-inset-top));
  padding: env(safe-area-inset-top) 16px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--sign);
  color: #fff;
}

.title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.all {
  font-size: 13px;
  min-height: 44px;
  color: rgba(255, 255, 255, 0.86);
}

.list {
  flex: 1;
  overflow: auto;
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px 8px 16px;
  border-top: 1px solid var(--line);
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
