<script setup lang="ts">
</script>

<template>
  <div class="shell">
    <div class="frame">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  background: var(--stage);
}

.frame {
  width: 100%;
  max-width: 430px;
  min-height: 100dvh;
  background: var(--paper);
  position: relative;
  overflow: hidden;
}
</style>
