<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(
  defineProps<{
    icon?: string
    title: string
    description?: string
    tags?: string[]
    link?: string
  }>(),
  { tags: () => [] }
)

const href = computed(() => (props.link ? withBase(props.link) : 'javascript:void(0)'))
</script>

<template>
  <a class="tech-card" :href="href">
    <div v-if="icon" class="card-icon">{{ icon }}</div>
    <h3>{{ title }}</h3>
    <p v-if="description">{{ description }}</p>
    <div v-if="tags.length" class="tag-row">
      <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
    <span v-if="link" class="card-link">进入知识体系 →</span>
  </a>
</template>
