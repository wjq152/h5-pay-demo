import { readonly, shallowRef } from 'vue'

const message = shallowRef('')
let timer = 0

export function useToast() {
  function show(text: string) {
    message.value = text
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      message.value = ''
    }, 2800)
  }

  return {
    message: readonly(message),
    show,
  }
}
