import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getProduct } from '@/data/catalog'
import type { CartLine } from '@/types'
import { readJson, writeJson } from '@/utils/storage'

const KEY = 'moye-cart-v1'

function lineKey(productId: string, skuId: string) {
  return `${productId}__${skuId}`
}

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>(readJson<CartLine[]>(KEY, []))

  watch(
    lines,
    (value) => {
      writeJson(KEY, value)
    },
    { deep: true },
  )

  const count = computed(() =>
    lines.value.reduce((sum, line) => sum + line.qty, 0),
  )

  const selectedLines = computed(() => lines.value.filter((line) => line.selected))

  const selectedCount = computed(() =>
    selectedLines.value.reduce((sum, line) => sum + line.qty, 0),
  )

  const selectedTotal = computed(() =>
    selectedLines.value.reduce((sum, line) => {
      const product = getProduct(line.productId)
      return product ? sum + product.price * line.qty : sum
    }, 0),
  )

  const allSelected = computed(
    () => lines.value.length > 0 && lines.value.every((line) => line.selected),
  )

  function add(productId: string, skuId: string, qty = 1) {
    const existing = lines.value.find(
      (line) => line.productId === productId && line.skuId === skuId,
    )
    if (existing) {
      existing.qty = Math.min(99, existing.qty + qty)
      existing.selected = true
      return
    }
    lines.value.push({ productId, skuId, qty, selected: true })
  }

  function setQty(productId: string, skuId: string, qty: number) {
    const line = lines.value.find(
      (item) => item.productId === productId && item.skuId === skuId,
    )
    if (!line) return
    line.qty = Math.min(99, Math.max(1, qty))
  }

  function toggle(productId: string, skuId: string) {
    const line = lines.value.find(
      (item) => item.productId === productId && item.skuId === skuId,
    )
    if (line) line.selected = !line.selected
  }

  function toggleAll(selected: boolean) {
    lines.value.forEach((line) => {
      line.selected = selected
    })
  }

  function remove(productId: string, skuId: string) {
    lines.value = lines.value.filter(
      (line) => lineKey(line.productId, line.skuId) !== lineKey(productId, skuId),
    )
  }

  function removeSelected() {
    const keys = new Set(
      selectedLines.value.map((line) => lineKey(line.productId, line.skuId)),
    )
    lines.value = lines.value.filter(
      (line) => !keys.has(lineKey(line.productId, line.skuId)),
    )
  }

  return {
    lines,
    count,
    selectedLines,
    selectedCount,
    selectedTotal,
    allSelected,
    add,
    setQty,
    toggle,
    toggleAll,
    remove,
    removeSelected,
  }
})
