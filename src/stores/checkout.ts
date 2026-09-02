import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CheckoutLine } from '@/types'
import { readSessionJson, writeSessionJson } from '@/utils/storage'

const KEY = 'moye-checkout-v1'

export const useCheckoutStore = defineStore('checkout', () => {
  const draft = ref<CheckoutLine[]>(readSessionJson<CheckoutLine[]>(KEY, []))

  watch(
    draft,
    (value) => {
      writeSessionJson(KEY, value)
    },
    { deep: true },
  )

  function setDraft(lines: CheckoutLine[]) {
    draft.value = lines.map((line) => ({ ...line }))
  }

  function clear() {
    draft.value = []
  }

  return { draft, setDraft, clear }
})
