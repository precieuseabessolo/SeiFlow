import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("moyenne");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      id: Date.now(),
      title,
      priority,
      date,
      completed: false,
    });

    setTitle("");
    setPriority("moyenne");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-700">Nouvelle tâche</h2>

      <input
        type="text"
        placeholder="Titre de la tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex gap-3">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="haute">🔴 Haute</option>
          <option value="moyenne">🟡 Moyenne</option>
          <option value="basse">🟢 Basse</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition-all"
      >
        + Ajouter la tâche
      </button>
    </form>
  );
}

export default TaskForm;