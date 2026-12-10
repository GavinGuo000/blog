<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as rawPosts } from '../../../blog/posts.data'
import type { Post } from '../../../blog/posts.data'

const props = withDefaults(
  defineProps<{
    limit?: number
    category?: string
    grid?: boolean
  }>(),
  { limit: 0, grid: false }
)

const posts = computed<Post[]>(() => {
  let list = rawPosts as Post[]
  if (props.category) {
    list = list.filter((p) => p.category === props.category)
  }
  if (props.limit > 0) {
    list = list.slice(0, props.limit)
  }
  return list
})
</script>

<template>
  <div :class="grid ? 'card-grid' : 'post-list'">
    <a v-for="post in posts" :key="post.url" class="post-card" :href="withBase(post.url)">
      <div v-if="post.date" class="date">{{ post.date }}</div>
      <h3>{{ post.title }}</h3>
      <p v-if="post.description">{{ post.description }}</p>
      <div v-if="post.tags && post.tags.length" class="tag-row">
        <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </a>
    <p v-if="!posts.length" class="empty">暂无文章，快去撰写第一篇技术文章吧。</p>
  </div>
</template>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.empty {
  color: var(--vp-c-text-3);
  font-size: 14px;
}
</style>
