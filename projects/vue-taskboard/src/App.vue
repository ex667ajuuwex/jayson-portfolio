<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { COLUMNS, PRIORITIES, useBoard } from "./useBoard";
import BoardColumn from "./components/BoardColumn.vue";
import TaskModal from "./components/TaskModal.vue";

const { state, byColumn, progress, tags, saveTask, removeTask, moveTask, resetDemo } = useBoard();

const editing = ref(null); // task object being edited, or {} for a new one

const openNew = (column = "todo") => (editing.value = { column });
const openEdit = (task) => (editing.value = { ...task });
const onSave = (task) => {
  saveTask(task);
  editing.value = null;
};
const onDelete = (id) => {
  removeTask(id);
  editing.value = null;
};

// keyboard shortcut: press "N" to add a task
const onKey = (e) => {
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
  if (!typing && !editing.value && e.key.toLowerCase() === "n") {
    e.preventDefault();
    openNew();
  }
};
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="app">
    <header class="header">
      <div>
        <h1>Website Launch Board</h1>
        <p class="sub">
          {{ progress.done }} of {{ progress.total }} tasks done
        </p>
        <div class="progress" :aria-label="`${progress.percent}% complete`">
          <span :style="{ width: progress.percent + '%' }" />
        </div>
      </div>
      <button class="btn primary" @click="openNew()">+ New task <kbd>N</kbd></button>
    </header>

    <div class="toolbar">
      <input v-model="state.search" class="search" type="search" placeholder="Search tasks or tags..." />
      <div class="chips" role="group" aria-label="Filter by priority">
        <button
          v-for="p in ['all', ...PRIORITIES]"
          :key="p"
          class="chip"
          :class="{ 'is-active': state.priority === p }"
          @click="state.priority = p"
        >
          {{ p === "all" ? "All" : p }}
        </button>
      </div>
      <button class="btn ghost small" @click="resetDemo">Reset demo</button>
    </div>

    <main class="board">
      <BoardColumn
        v-for="col in COLUMNS"
        :key="col.id"
        :column="col"
        :tasks="byColumn[col.id]"
        @add="openNew(col.id)"
        @edit="openEdit"
        @move="moveTask"
      />
    </main>

    <p class="footer">
      Demo project by Jayson Rusia · Vue 3, Composition API, drag and drop, localStorage ·
      <a href="/">Back to portfolio</a>
    </p>

    <TaskModal
      v-if="editing"
      :task="editing"
      :columns="COLUMNS"
      :priorities="PRIORITIES"
      :tags="tags"
      @close="editing = null"
      @save="onSave"
      @delete="onDelete"
    />
  </div>
</template>
