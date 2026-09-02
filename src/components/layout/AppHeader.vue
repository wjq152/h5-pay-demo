<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'

const props = defineProps<{
  title?: string
  backTo?: string
}>()

const route = useRoute()
const router = useRouter()
const heading = computed(() => props.title ?? String(route.meta.title ?? ''))

function goBack() {
  if (props.backTo) {
    router.push(props.backTo)
    return
  }
  if (window.history.length > 1) {
    router.back()
    return
  }
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="header">
    <button class="back" type="button" aria-label="返回" @click="goBack">
      <ChevronLeft :size="22" :stroke-width="1.6" />
    </button>
    <h1 class="title">{{ heading }}</h1>
    <span class="spacer" />
  </header>
</template>

<style scoped>
.header {
  height: calc(var(--header-h) + env(safe-area-inset-top));
  display: flex;
  align-items: center;
  padding: env(safe-area-inset-top) 8px 0;
  background: var(--sign);
  color: #fff;
  position: sticky;
  top: 0;
  z-index: var(--z-header);
}

.back,
.spacer {
  width: var(--touch);
  height: var(--touch);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.title {
  flex: 1;
  margin: 0;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.08em;
}
</style>
