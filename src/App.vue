<script setup lang="ts">
import PhoneShell from '@/components/layout/PhoneShell.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
</script>

<template>
  <PhoneShell>
    <RouterView />
    <ToastHost />
  </PhoneShell>
</template>
