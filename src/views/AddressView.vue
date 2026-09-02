<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AddressForm from '@/components/address/AddressForm.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useToast } from '@/composables/useToast'
import { useAddressStore } from '@/stores/address'
import {
  cloneAddress,
  type AddressErrors,
  type AddressField,
  validateAddress,
} from '@/utils/address'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const addressStore = useAddressStore()

const draft = ref(cloneAddress(addressStore.current))
const errors = ref<AddressErrors>({})
const fromCheckout = computed(() => route.query.from === 'checkout')

onMounted(() => {
  draft.value = cloneAddress(addressStore.current)
})

function focusFirstError(next: AddressErrors) {
  const order: AddressField[] = ['name', 'phone', 'region', 'line']
  const key = order.find((field) => next[field])
  if (!key) return
  const el = document.getElementById(`addr-${key}`)
  el?.focus()
}

function save() {
  const next = validateAddress(draft.value)
  errors.value = next
  if (Object.keys(next).length > 0) {
    focusFirstError(next)
    return
  }
  addressStore.save(draft.value)
  toast.show('地址已保存')
  if (fromCheckout.value) {
    router.replace({ name: 'checkout' })
    return
  }
  router.back()
}
</script>

<template>
  <div class="page">
    <AppHeader
      :title="fromCheckout ? '填写地址' : '收货地址'"
      :back-to="fromCheckout ? '/checkout' : '/me'"
    />
    <div class="scroll">
      <AddressForm v-model="draft" :errors="errors" />
    </div>
    <div class="foot">
      <AppButton @click="save">保存地址</AppButton>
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

.foot {
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--line);
}

.foot :deep(.btn) {
  width: 100%;
}
</style>
