import { computed, reactive, watch } from "vue";

const STORAGE_KEY = "vue-taskboard-v1";

export const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];

export const PRIORITIES = ["low", "medium", "high"];

const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

const uid = () => Math.random().toString(36).slice(2, 9);

const seed = () => [
  { id: uid(), title: "Build homepage hero from Figma", tag: "Frontend", priority: "high", due: daysFromNow(1), column: "doing" },
  { id: uid(), title: "Set up contact form validation", tag: "Frontend", priority: "medium", due: daysFromNow(3), column: "todo" },
  { id: uid(), title: "Optimize images for mobile", tag: "Performance", priority: "low", due: daysFromNow(6), column: "todo" },
  { id: uid(), title: "Create WordPress custom post type for events", tag: "WordPress", priority: "medium", due: daysFromNow(4), column: "todo" },
  { id: uid(), title: "Fix navbar overlap on small screens", tag: "Bug", priority: "high", due: daysFromNow(-1), column: "review" },
  { id: uid(), title: "Design social banner in Canva", tag: "Design", priority: "low", due: daysFromNow(2), column: "done" },
  { id: uid(), title: "Deploy staging site", tag: "DevOps", priority: "medium", due: daysFromNow(0), column: "done" },
];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    /* ignore broken or blocked storage */
  }
  return seed();
}

// One shared store (a tiny composable instead of Pinia, since the app is small).
const state = reactive({
  tasks: load(),
  search: "",
  priority: "all",
});

watch(
  () => state.tasks,
  (tasks) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      /* ignore */
    }
  },
  { deep: true }
);

export function useBoard() {
  const filtered = computed(() => {
    const q = state.search.trim().toLowerCase();
    return state.tasks.filter(
      (t) =>
        (state.priority === "all" || t.priority === state.priority) &&
        (!q || t.title.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q))
    );
  });

  const byColumn = computed(() =>
    Object.fromEntries(COLUMNS.map((c) => [c.id, filtered.value.filter((t) => t.column === c.id)]))
  );

  const progress = computed(() => {
    const total = state.tasks.length;
    const done = state.tasks.filter((t) => t.column === "done").length;
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
  });

  const tags = computed(() => [...new Set(state.tasks.map((t) => t.tag).filter(Boolean))].sort());

  function saveTask(data) {
    if (data.id) {
      const t = state.tasks.find((x) => x.id === data.id);
      if (t) Object.assign(t, data);
    } else {
      state.tasks.push({ ...data, id: uid() });
    }
  }

  function removeTask(id) {
    state.tasks = state.tasks.filter((t) => t.id !== id);
  }

  /** Move a task into a column, before another task (or to the end). */
  function moveTask(id, column, beforeId = null) {
    const from = state.tasks.findIndex((t) => t.id === id);
    if (from === -1 || id === beforeId) return;
    const [task] = state.tasks.splice(from, 1);
    task.column = column;
    const to = beforeId ? state.tasks.findIndex((t) => t.id === beforeId) : -1;
    if (to === -1) state.tasks.push(task);
    else state.tasks.splice(to, 0, task);
  }

  function resetDemo() {
    state.tasks = seed();
  }

  return { state, byColumn, progress, tags, saveTask, removeTask, moveTask, resetDemo };
}
