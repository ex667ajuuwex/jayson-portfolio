<script setup>
import { computed, ref } from "vue";

const props = defineProps({ task: { type: Object, required: true } });
const emit = defineEmits(["edit"]);
const dragging = ref(false);

const today = new Date().toISOString().slice(0, 10);
const dueLabel = computed(() => {
  if (!props.task.due) return "";
  if (props.task.due === today) return "Due today";
  return new Date(props.task.due + "T00:00").toLocaleDateString("en-PH", { month: "short", day: "numeric" });
});
const overdue = computed(() => props.task.due && props.task.due < today && props.task.column !== "done");

function onDragStart(e) {
  e.dataTransfer.setData("text/plain", props.task.id);
  e.dataTransfer.effectAllowed = "move";
  dragging.value = true;
}
</script>

<template>
  <article
    class="card"
    :class="{ 'is-dragging': dragging, 'is-done': task.column === 'done' }"
    :data-task-id="task.id"
    draggable="true"
    tabindex="0"
    @dragstart="onDragStart"
    @dragend="dragging = false"
    @click="emit('edit')"
    @keydown.enter="emit('edit')"
  >
    <div class="card-top">
      <span class="prio" :class="`prio-${task.priority}`">{{ task.priority }}</span>
      <span v-if="task.tag" class="tag">{{ task.tag }}</span>
    </div>
    <p class="card-title">{{ task.title }}</p>
    <p v-if="task.due" class="due" :class="{ 'is-overdue': overdue }">
      {{ overdue ? "Overdue · " : "" }}{{ dueLabel }}
    </p>
  </article>
</template>
