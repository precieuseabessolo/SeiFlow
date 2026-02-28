import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const filters = ["toutes", "actives", "terminées"];

function Tasks() {
  const [tasks, setTasks] = useLocalStorage("seiflow-tasks", []);
  const [filter, setFilter] = useState("toutes");

  const addTask = (task) => setTasks([...tasks, task]);

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTask = (id) =>
    setTasks(tasks.filter((t) => t.id !== id));

  const filteredTasks = tasks.filter((t) => {
    if (filter === "actives") return !t.completed;
    if (filter === "terminées") return t.completed;
    return true;
  });

  return (
    <div className="max-w-2xl mx-auto">
      {/* Titre */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-700">Mes Tâches</h1>
        <p className="text-slate-400 text-sm mt-1">
          {tasks.filter(t => !t.completed).length} tâche(s) restante(s)
        </p>
      </div>

      {/* Formulaire */}
      <TaskForm onAdd={addTask} />

      {/* Filtres */}
      <div className="flex gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize
              ${filter === f
                ? "bg-blue-500 text-white"
                : "bg-white text-slate-500 hover:bg-slate-100"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Liste */}
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}

export default Tasks;