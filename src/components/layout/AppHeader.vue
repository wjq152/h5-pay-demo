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
  height: var(--header-h);
  display: flex;
  align-items: center;
  padding: 0 8px;
  border-bottom: 1px solid var(--line);
  background: var(--paper);
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  padding-top: env(safe-area-inset-top);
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
}
</style>
