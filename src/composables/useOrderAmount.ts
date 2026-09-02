import { computed } from 'vue'
import { getProduct } from '@/data/catalog'
import type { CheckoutLine } from '@/types'

export function useOrderAmount(lines: () => CheckoutLine[]) {
  const items = computed(() =>
    lines().flatMap((line) => {
      const product = getProduct(line.productId)
      if (!product) return []
      const sku = product.skus.find((item) => item.id === line.skuId) ?? product.skus[0]
      return [
        {
          ...line,
          product,
          sku,
          subtotal: product.price * line.qty,
        },
      ]
    }),
  )

  const goodsTotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.subtotal, 0),
  )

  const freight = computed(() => 0)

  const payable = computed(() => goodsTotal.value + freight.value)

  return { items, goodsTotal, freight, payable }
}
