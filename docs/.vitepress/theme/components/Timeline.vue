<script setup lang="ts">
interface TimelineItem {
  period: string
  title: string
  org?: string
  desc?: string
}

defineProps<{
  items: TimelineItem[]
}>()
</script>

<template>
  <div class="timeline">
    <div v-for="(item, i) in items" :key="i" class="timeline-item">
      <div class="period">{{ item.period }}</div>
      <h4>{{ item.title }}</h4>
      <div v-if="item.org" class="org">{{ item.org }}</div>
      <div v-if="item.desc" class="desc">{{ item.desc }}</div>
    </div>
  </div>
</template>
