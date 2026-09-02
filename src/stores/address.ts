import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Address } from '@/types'
import { cloneAddress, isAddressComplete } from '@/utils/address'
import { readJson, writeJson } from '@/utils/storage'

const KEY = 'moye-address-v1'

function normalize(raw: Partial<Address> | null): Address {
  return {
    name: raw?.name?.trim() ?? '',
    phone: raw?.phone?.trim() ?? '',
    region: raw?.region?.trim() ?? '',
    line: raw?.line?.trim() ?? '',
  }
}

export const useAddressStore = defineStore('address', () => {
  const current = ref<Address>(normalize(readJson<Partial<Address> | null>(KEY, null)))

  watch(
    current,
    (value) => {
      writeJson(KEY, value)
    },
    { deep: true },
  )

  const complete = computed(() => isAddressComplete(current.value))

  function save(address: Address) {
    current.value = cloneAddress(address)
  }

  return {
    current,
    complete,
    save,
  }
})
