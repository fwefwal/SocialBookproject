<script setup>
import { ref, watch } from 'vue'
import { usePostsStore } from '../stores/posts'
import EditModal from './EditModal.vue'
import CommentList from './CommentList.vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const postsStore = usePostsStore()

const isEditOpen = ref(false)
const draftText = ref(props.post.title)

const showActions = ref(true)

watch(
  () => props.post.title,
  (val) => {
    if (!isEditOpen.value) draftText.value = val
  }
)

const openEdit = () => {
  draftText.value = props.post.title
  isEditOpen.value = true
}

const closeEdit = () => {
  isEditOpen.value = false
}

const confirmEdit = () => {
  postsStore.updatePost(props.post.id, draftText.value)
  isEditOpen.value = false
}

const toggleActionsAndComments = () => {
  showActions.value = !showActions.value
  postsStore.toggleComments(props.post.id)
}
</script>

<style scoped>
.post-actions-collapsed {
  margin-top: 8px;
  text-align: left;
}
</style>

<template>
  <div class="post-card">
    <div class="post-text">{{ post.title }}</div>
    <div class="muchline"></div>

    <div v-if="showActions" class="post-actions" id="uperhiden">
      <button 
        class="btn" 
        type="button" 
        @click="toggleActionsAndComments"
      >
        Комментарии
      </button>
      <p>Количество комментарий - {{ post.comments.length }}</p>
      <button class="btn secondary" type="button" @click="openEdit">
        Изменить
      </button>
      <button class="btn danger" type="button" @click="postsStore.deletePost(post.id)">
        Удалить
      </button>
    </div>

    <div v-else class="post-actions-collapsed">
      <button 
        class="btn" 
        type="button" 
        @click="toggleActionsAndComments"
      >
        Комментарии ({{ post.comments.length }})
      </button>
    </div>

    <CommentList v-if="post.isShow" :post="post" />

    <EditModal
      :open="isEditOpen"
      :value="draftText"
      @update:value="draftText = $event"
      @close="closeEdit"
      @confirm="confirmEdit"
    />
  </div>
</template>
