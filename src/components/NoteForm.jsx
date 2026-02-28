import { useState } from "react";

const colors = ["#fef9c3", "#dbeafe", "#dcfce7", "#fce7f3", "#ede9fe", "#ffedd5"];

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("#fef9c3");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;

    onAdd({
      id: Date.now(),
      title,
      content,
      color,
      date: new Date().toLocaleDateString("fr-FR"),
    });

    setTitle("");
    setContent("");
    setColor("#fef9c3");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-700">Nouvelle note</h2>

      <input
        type="text"
        placeholder="Titre..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <textarea
        placeholder="Contenu de la note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
      />

      {/* Sélecteur de couleur */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500">Couleur :</span>
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            style={{ backgroundColor: c }}
            className={`w-7 h-7 rounded-full border-2 transition-all ${
              color === c ? "border-blue-500 scale-110" : "border-transparent"
            }`}
          />
        ))}
      </div>

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-xl transition-all"
      >
        + Ajouter la note
      </button>
    </form>
  );
}

export default NoteForm;