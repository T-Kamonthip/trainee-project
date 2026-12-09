<template>
  <PostEditorDialog
    :users="users"
    :initial-user-id="initialUserId"
    @saved="(post) => emit('saved', post)"
    @cancel="emit('cancel')"
  />
</template>

<script setup>
import PostEditorDialog from "../../../components/PostEditorDialog.vue";

defineProps({
  users: { type: Array, required: true },
  initialUserId: { type: Number, default: null },
});
const emit = defineEmits(["saved", "cancel"]);
</script>
