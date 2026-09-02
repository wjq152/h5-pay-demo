<script setup lang="ts">
import type { LogisticsEvent } from '@/types'

defineProps<{
  events: LogisticsEvent[]
}>()
</script>

<template>
  <ol class="timeline">
    <li v-for="(event, index) in events" :key="event.title + event.timeLabel" class="step">
      <div class="rail">
        <span class="dot" :class="{ now: index === 0 }" />
        <span v-if="index < events.length - 1" class="wire" />
      </div>
      <div class="body">
        <h3 class="title">{{ event.title }}</h3>
        <p class="desc">{{ event.timeLabel }}<br />{{ event.desc }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  list-style: none;
  margin: 0;
  padding: 8px 16px 8px;
}

.step {
  display: grid;
  grid-template-columns: 14px 1fr;
  gap: 12px;
}

.rail {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dot {
  width: 10px;
  height: 10px;
  border: 2px solid var(--cta);
  background: var(--paper);
  margin-top: 4px;
}

.dot.now {
  background: var(--cta);
}

.wire {
  width: 1px;
  flex: 1;
  background: var(--line);
  min-height: 28px;
}

.title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.desc {
  margin: 4px 0 16px;
  font-size: 12px;
  color: var(--muted);
  line-height: 1.5;
}
</style>
