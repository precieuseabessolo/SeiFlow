function NoteCard({ note, onDelete }) {
  return (
    <div
      style={{ backgroundColor: note.color }}
      className="rounded-2xl p-5 flex flex-col gap-2 shadow-sm relative group"
    >
      {/* Bouton supprimer */}
      <button
        onClick={() => onDelete(note.id)}
        className="absolute top-3 right-3 text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-lg"
      >
        ✕
      </button>

      {/* Titre */}
      {note.title && (
        <h3 className="font-semibold text-slate-700 text-sm pr-6">{note.title}</h3>
      )}

      {/* Contenu */}
      {note.content && (
        <p className="text-slate-600 text-sm leading-relaxed">{note.content}</p>
      )}

      {/* Date */}
      <p className="text-xs text-slate-400 mt-auto pt-2">{note.date}</p>
    </div>
  );
}

export default NoteCard;