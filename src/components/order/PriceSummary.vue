<script setup lang="ts">
import { formatYuan } from '@/utils/money'

defineProps<{
  goodsTotal: number
  freight: number
  payable: number
}>()
</script>

<template>
  <div class="sum">
    <p class="line">
      <span>商品</span>
      <span class="tabular">{{ formatYuan(goodsTotal) }}</span>
    </p>
    <p class="line">
      <span>运费</span>
      <span>{{ freight === 0 ? '免运费' : formatYuan(freight) }}</span>
    </p>
    <p class="total">
      <span>实付</span>
      <span class="tabular">{{ formatYuan(payable) }}</span>
    </p>
  </div>
</template>

<style scoped>
.sum {
  padding: 16px;
}

.line,
.total {
  display: flex;
  justify-content: space-between;
  margin: 0;
  font-size: 13px;
  color: var(--muted);
  line-height: 2;
}

.total {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
}

.total span:last-child {
  color: var(--cta);
}
</style>
