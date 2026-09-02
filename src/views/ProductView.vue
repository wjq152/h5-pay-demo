<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import DetailFooter from '@/components/product/DetailFooter.vue'
import ProductMedia from '@/components/product/ProductMedia.vue'
import SkuChips from '@/components/product/SkuChips.vue'
import { useToast } from '@/composables/useToast'
import { getProduct } from '@/data/catalog'
import { useCartStore } from '@/stores/cart'
import { useCheckoutStore } from '@/stores/checkout'
import { formatYuanShort } from '@/utils/money'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const checkout = useCheckoutStore()
const toast = useToast()

const product = computed(() => getProduct(String(route.params.id)))
const skuId = shallowRef('')

watch(
  product,
  (value) => {
    skuId.value = value?.skus[0]?.id ?? ''
  },
  { immediate: true },
)

function addToCart() {
  if (!product.value) return
  cart.add(product.value.id, skuId.value)
  toast.show('已加入购物车')
}

function buyNow() {
  if (!product.value) return
  checkout.setDraft([{ productId: product.value.id, skuId: skuId.value, qty: 1 }])
  router.push({ name: 'checkout' })
}
</script>

<template>
  <div v-if="product" class="page">
    <AppHeader title="商品详情" />
    <div class="scroll">
      <ProductMedia :kind="product.thumb" :tint="product.tint" size="hero" />
      <section class="block">
        <h1 class="name">{{ product.name }}</h1>
        <p class="price tabular">{{ formatYuanShort(product.price) }}</p>
        <p class="label">规格</p>
        <SkuChips v-model="skuId" :skus="product.skus" />
      </section>
      <section class="block">
        <p class="label">说明</p>
        <p class="desc">{{ product.desc }}</p>
      </section>
    </div>
    <DetailFooter @add="addToCart" @buy="buyNow" />
  </div>
  <div v-else class="page">
    <AppHeader />
    <p class="missing">商品不存在</p>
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

.block {
  padding: 16px;
  border-bottom: 1px solid var(--line);
}

.name {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
}

.price {
  margin: 8px 0 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--cta);
}

.label {
  margin: 16px 0 0;
  font-size: 12px;
  color: var(--muted);
}

.desc {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--muted);
  line-height: 1.7;
}

.missing {
  padding: 48px 16px;
  text-align: center;
  color: var(--muted);
}
</style>
