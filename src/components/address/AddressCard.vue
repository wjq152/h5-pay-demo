<script setup lang="ts">
import { computed } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import type { Address } from '@/types'
import { formatStreet, isAddressComplete } from '@/utils/address'

const props = defineProps<{
  address: Address
}>()

const emit = defineEmits<{
  click: []
}>()

const complete = computed(() => isAddressComplete(props.address))
const street = computed(() => formatStreet(props.address))
</script>

<template>
  <button class="card" type="button" @click="emit('click')">
    <div class="body">
      <div class="muted">收货地址</div>
      <template v-if="complete">
        <div class="name">{{ address.name }}　{{ address.phone }}</div>
        <div class="street">{{ street }}</div>
      </template>
      <div v-else class="hint">填写收货人、电话和地址</div>
    </div>
    <ChevronRight class="chev" :size="18" :stroke-width="1.6" />
  </button>
</template>

<style scoped>
.card {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  text-align: left;
  background: var(--card);
  border-bottom: 1px solid var(--line);
}

.card:active {
  background: var(--paper-2);
}

.body {
  flex: 1;
  min-width: 0;
}

.muted {
  font-size: 13px;
  color: var(--muted);
}

.name {
  margin-top: 6px;
  font-weight: 600;
}

.street,
.hint {
  margin-top: 4px;
  font-size: 13px;
  color: var(--muted);
  line-height: 1.5;
}

.chev {
  flex-shrink: 0;
  color: var(--muted);
}
</style>
