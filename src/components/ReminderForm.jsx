import { useState } from "react";

function ReminderForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    onAdd({
      id: Date.now(),
      title,
      date,
      description,
    });

    setTitle("");
    setDate("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-700">Nouveau rappel</h2>

      <input
        type="text"
        placeholder="Titre du rappel..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        type="text"
        placeholder="Description (optionnel)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition-all"
      >
        + Ajouter le rappel
      </button>
    </form>
  );
}

export default ReminderForm;