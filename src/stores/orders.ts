import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { getProduct } from '@/data/catalog'
import type { Address, CheckoutLine, LogisticsEvent, Order, OrderStatus } from '@/types'
import {
  createOrderId,
  createTrackingNo,
  formatClock,
  formatDateTime,
  shiftHours,
} from '@/utils/id'
import { readJson, writeJson } from '@/utils/storage'

const KEY = 'moye-orders-v1'

function buildLogistics(paidAt: number): LogisticsEvent[] {
  const shipped = new Date(paidAt)
  const collected = new Date(shiftHours(paidAt, -2))
  return [
    {
      title: '上海转运中心已发出',
      desc: '快件已发往静安网点',
      timeLabel: `今天 ${formatClock(shipped)}`,
    },
    {
      title: '已揽收',
      desc: '杭州市余杭区揽收成功',
      timeLabel: `今天 ${formatClock(collected)}`,
    },
    {
      title: '已支付',
      desc: '订单已生成',
      timeLabel: formatDateTime(paidAt),
    },
  ]
}

export const useOrderStore = defineStore('orders', () => {
  const orders = ref<Order[]>(readJson<Order[]>(KEY, []))

  watch(
    orders,
    (value) => {
      writeJson(KEY, value)
    },
    { deep: true },
  )

  const list = computed(() =>
    [...orders.value].sort((a, b) => b.createdAt - a.createdAt),
  )

  function getById(id: string) {
    return orders.value.find((order) => order.id === id)
  }

  function createFromDraft(lines: CheckoutLine[], address: Address) {
    const items = lines.flatMap((line) => {
      const product = getProduct(line.productId)
      if (!product) return []
      const sku = product.skus.find((item) => item.id === line.skuId) ?? product.skus[0]
      return [
        {
          productId: product.id,
          skuId: sku.id,
          name: product.name,
          skuLabel: sku.label,
          price: product.price,
          qty: line.qty,
          thumb: product.thumb,
          tint: product.tint,
        },
      ]
    })

    if (items.length === 0) return null

    const order: Order = {
      id: createOrderId(),
      createdAt: Date.now(),
      status: 'unpaid',
      items,
      freight: 0,
      address: { ...address, region: address.region ?? '', line: address.line },
      logistics: [],
      trackingNo: '',
    }
    orders.value.unshift(order)
    return order
  }

  function markPaid(id: string) {
    const order = getById(id)
    if (!order || order.status !== 'unpaid') return order
    const paidAt = Date.now()
    order.status = 'shipping'
    order.trackingNo = createTrackingNo()
    order.logistics = buildLogistics(paidAt)
    return order
  }

  function markDone(id: string) {
    const order = getById(id)
    if (!order || order.status !== 'shipping') return order
    order.status = 'done'
    return order
  }

  function statusLabel(status: OrderStatus) {
    if (status === 'unpaid') return '待支付'
    if (status === 'shipping') return '运输中'
    return '已完成'
  }

  return {
    orders,
    list,
    getById,
    createFromDraft,
    markPaid,
    markDone,
    statusLabel,
  }
})
