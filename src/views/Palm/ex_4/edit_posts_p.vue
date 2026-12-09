<template>
  <PostEditorDialog
    v-if="post"
    :post="post"
    :users="users"
    @saved="(updated) => emit('saved', updated)"
    @cancel="emit('cancel')"
  />
  <Dialog
    v-else
    header="แก้ไขโพสต์"
    class="post-editor"
    modal
    :visible="true"
    :closable="false"
  >
    <template #footer>
      <Button label="ยกเลิก" text @click="emit('cancel')" />
    </template>
  </Dialog>
</template>

<script setup>
import { onMounted, ref } from "vue";
import PostEditorDialog from "../../../components/PostEditorDialog.vue";
import { getPostById } from "../../../services/User_p_Service";

const props = defineProps({
  id: { type: String, required: true },
  users: { type: Array, required: true },
});
const emit = defineEmits(["saved", "cancel"]);
const post = ref(null);
const error = ref("");

onMounted(async () => {
  try {
    post.value = await getPostById(props.id);
    if (!post.value) error.value = "ไม่พบโพสต์นี้";
  } catch {
    error.value = "โหลดโพสต์ไม่สำเร็จ";
  }
});
</script>
