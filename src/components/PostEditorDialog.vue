<template>
  <Dialog
    :header="post ? 'แก้ไขโพสต์' : 'เพิ่มโพสต์ใหม่'"
    class="post-editor"
    modal
    :visible="true"
    :closable="false"
  >
    <form
      id="post-editor-form"
      class="post-editor-fields"
      @submit.prevent="savePost"
    >
      <label for="post-author">ผู้โพส</label>
      <Select
        class="post-author-select"
        overlayClass="post-author-options"
        inputId="post-author"
        v-model="userId"
        :options="users"
        optionLabel="name"
        optionValue="id"
        placeholder="เลือกผู้เขียนโพสต์"
        filter
      />

      <label for="post-title">หัวเรื่อง</label>
      <InputText
        id="post-title"
        v-model="title"
        placeholder="ระบุหัวข้อโพสต์"
      />

      <label for="post-body">เนื้อหา</label>
      <Textarea
        id="post-body"
        v-model="body"
        rows="7"
        placeholder="เขียนเนื้อหาโพสต์"
      />
    </form>
    <template #footer>
      <Button
        label="ยกเลิก"
        type="button"
        severity="secondary"
        text
        :disabled="saving"
        @click="emit('cancel')"
      />
      <Button
        type="submit"
        form="post-editor-form"
        :label="post ? 'บันทึกการแก้ไข' : 'เพิ่มโพสต์'"
        :icon="post ? 'pi pi-check' : 'pi pi-plus'"
        :loading="saving"
        :disabled="saving"
      />
    </template>
  </Dialog>
</template>

<script setup>
import { createPosts, updatePost } from "../services/User_p_Service";
import { ref } from "vue";

const props = defineProps({
  users: { type: Array, required: true },
  post: { type: Object, default: null },
  initialUserId: { type: Number, default: null },
});

const emit = defineEmits(["saved", "cancel"]);

const userId = ref(props.post?.userId ?? props.initialUserId);
const title = ref(props.post?.title ?? "");
const body = ref(props.post?.body ?? "");
const saving = ref(false);
const error = ref("");

async function savePost() {
  if (saving.value) return;
  if (userId.value == null || !title.value.trim() || !body.value.trim()) {
    error.value = "กรอกข้อมูลให้ครบทุกช่อง";
    return;
  }

  saving.value = true;
  error.value = "";

  try {
    const fields = {
      userId: userId.value,
      title: title.value.trim(),
      body: body.value.trim(),
    };
    const savedPost = props.post
      ? await updatePost(props.post.id, fields)
      : await createPosts(fields);
    emit("saved", savedPost);
  } catch {
    error.value = "บันทึกโพสต์ไม่สำเร็จ กรุณาลองใหม่";
  } finally {
    saving.value = false;
  }
}
</script>
