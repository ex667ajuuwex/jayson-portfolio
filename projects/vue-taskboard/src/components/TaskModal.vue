<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";

const props = defineProps({
  task: { type: Object, required: true },
  columns: { type: Array, required: true },
  priorities: { type: Array, required: true },
  tags: { type: Array, default: () => [] },
});
const emit = defineEmits(["close", "save", "delete"]);

const form = reactive({
  id: props.task.id ?? null,
  title: props.task.title ?? "",
  tag: props.task.tag ?? "",
  priority: props.task.priority ?? "medium",
  due: props.task.due ?? "",
  column: props.task.column ?? "todo",
});
const error = ref("");
const titleInput = ref(null);

onMounted(async () => {
  await nextTick();
  titleInput.value?.focus();
});

function submit() {
  if (form.title.trim().length < 3) {
    error.value = "Give the task a title (at least 3 characters).";
    return;
  }
  const data = { ...form, title: form.title.trim(), tag: form.tag.trim() };
  if (!data.id) delete data.id;
  emit("save", data);
}

function remove() {
  if (window.confirm(`Delete "${form.title}"?`)) emit("delete", form.id);
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')" @keydown.esc="emit('close')">
    <form class="modal" role="dialog" aria-modal="true" @submit.prevent="submit">
      <h2>{{ form.id ? "Edit task" : "New task" }}</h2>

      <label class="field">
        <span>Title</span>
        <input ref="titleInput" v-model="form.title" placeholder="What needs to be done?" @input="error = ''" />
        <small v-if="error" class="error">{{ error }}</small>
      </label>

      <div class="row">
        <label class="field">
          <span>Tag</span>
          <input v-model="form.tag" list="tag-list" placeholder="e.g. Frontend" />
          <datalist id="tag-list">
            <option v-for="t in tags" :key="t" :value="t" />
          </datalist>
        </label>
        <label class="field">
          <span>Due date</span>
          <input v-model="form.due" type="date" />
        </label>
      </div>

      <div class="row">
        <label class="field">
          <span>Priority</span>
          <select v-model="form.priority">
            <option v-for="p in priorities" :key="p" :value="p">{{ p }}</option>
          </select>
        </label>
        <label class="field">
          <span>Status</span>
          <select v-model="form.column">
            <option v-for="c in columns" :key="c.id" :value="c.id">{{ c.title }}</option>
          </select>
        </label>
      </div>

      <div class="modal-actions">
        <button v-if="form.id" type="button" class="btn danger" @click="remove">Delete</button>
        <span class="spacer" />
        <button type="button" class="btn ghost" @click="emit('close')">Cancel</button>
        <button type="submit" class="btn primary">{{ form.id ? "Save" : "Add task" }}</button>
      </div>
    </form>
  </div>
</template>
