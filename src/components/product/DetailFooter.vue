<script setup lang="ts">
const emit = defineEmits<{
  add: []
  buy: []
}>()
</script>

<template>
  <div class="bar">
    <button class="ghost" type="button" @click="emit('add')">加入购物车</button>
    <button class="solid" type="button" @click="emit('buy')">立即购买</button>
  </div>
</template>

<style scoped>
.bar {
  display: flex;
  border-top: 1px solid var(--line);
  padding-bottom: env(safe-area-inset-bottom);
}

.ghost,
.solid {
  height: 52px;
  font-size: 15px;
  font-weight: 600;
}

.ghost {
  flex: 1;
  background: var(--card);
}

.solid {
  flex: 1.2;
  background: var(--cta);
  color: var(--on-cta);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.ghost:active,
.solid:active {
  transform: scale(0.98);
  transition: transform var(--dur) var(--ease);
}
</style>
