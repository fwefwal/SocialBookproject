<script setup>
import { usePostsStore } from '../stores/posts'
import AddComment from './AddComment.vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const postsStore = usePostsStore()
</script>

<template>
  <div class="comments">
        <AddComment :post-id="post.id" />
    <div v-for="c in post.comments" :key="c.id" class="comment-item">
      <span class="comment">{{ c.text }}</span>
      <button
        class="btn"
        type="button"
        @click="postsStore.deleteComment(post.id, c.id)">
        Удалить
      </button>
    </div>
  </div>
</template>