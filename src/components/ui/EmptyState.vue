<script setup lang="ts">
defineProps<{
  title: string
  actionLabel?: string
}>()

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="empty">
    <p class="title">{{ title }}</p>
    <button v-if="actionLabel" class="link" type="button" @click="emit('action')">
      {{ actionLabel }}
    </button>
  </div>
</template>

<style scoped>
.empty {
  padding: 64px 24px;
  text-align: center;
}

.title {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}

.link {
  margin-top: 16px;
  min-height: var(--touch);
  padding: 0 16px;
  border: 1px solid var(--cta);
  font-size: 13px;
  font-weight: 600;
  color: var(--cta);
}
</style>
