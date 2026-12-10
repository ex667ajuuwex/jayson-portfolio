<script setup>
import { ref } from "vue";
import TaskCard from "./TaskCard.vue";

const props = defineProps({
  column: { type: Object, required: true },
  tasks: { type: Array, required: true },
});
const emit = defineEmits(["add", "edit", "move"]);

const over = ref(false);
const beforeId = ref(null);

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
  over.value = true;
  // find the card the pointer is above, to drop before it
  const cards = [...e.currentTarget.querySelectorAll("[data-task-id]")];
  const next = cards.find((c) => {
    const r = c.getBoundingClientRect();
    return e.clientY < r.top + r.height / 2;
  });
  beforeId.value = next ? next.dataset.taskId : null;
}

function onDrop(e) {
  const id = e.dataTransfer.getData("text/plain");
  if (id) emit("move", id, props.column.id, beforeId.value);
  over.value = false;
  beforeId.value = null;
}

function onDragLeave(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    over.value = false;
    beforeId.value = null;
  }
}
</script>

<template>
  <section class="column" :class="[`col-${column.id}`, { 'is-over': over }]">
    <header class="column-head">
      <h2>
        <span class="col-dot" />{{ column.title }}
        <span class="count">{{ tasks.length }}</span>
      </h2>
      <button class="icon-btn" :aria-label="`Add task to ${column.title}`" @click="emit('add')">+</button>
    </header>

    <div class="column-body" @dragover="onDragOver" @drop="onDrop" @dragleave="onDragLeave">
      <template v-for="task in tasks" :key="task.id">
        <div v-if="over && beforeId === task.id" class="drop-line" />
        <TaskCard :task="task" @edit="emit('edit', task)" />
      </template>
      <div v-if="over && !beforeId" class="drop-line" />
      <p v-if="!tasks.length && !over" class="empty">Drop tasks here</p>
    </div>
  </section>
</template>
