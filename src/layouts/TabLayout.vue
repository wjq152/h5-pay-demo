<script setup lang="ts">
import TabBar from '@/components/layout/TabBar.vue'
</script>

<template>
  <div class="layout">
    <div class="main">
      <RouterView v-slot="{ Component }">
        <KeepAlive>
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </div>
    <TabBar />
  </div>
</template>

<style scoped>
.layout {
  height: 100dvh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
}
</style>
