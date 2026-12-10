<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = withDefaults(
  defineProps<{
    name: string
    period?: string
    role?: string
    description?: string
    tags?: string[]
    link?: string
  }>(),
  { tags: () => [] }
)

const href = computed(() => (props.link ? withBase(props.link) : 'javascript:void(0)'))
</script>

<template>
  <a class="project-card" :href="href">
    <div v-if="period || role" class="meta">
      <span v-if="period">{{ period }}</span>
      <span v-if="period && role"> · </span>
      <span v-if="role">{{ role }}</span>
    </div>
    <h3>{{ name }}</h3>
    <p v-if="description">{{ description }}</p>
    <div v-if="tags.length" class="tag-row">
      <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
    <span v-if="link" class="card-link">查看项目详情 →</span>
  </a>
</template>
