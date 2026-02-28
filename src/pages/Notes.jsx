import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

function Notes() {
  const [notes, setNotes] = useLocalStorage("seiflow-notes", []);
  const [search, setSearch] = useState("");

  const addNote = (note) => setNotes([note, ...notes]);
  const deleteNote = (id) => setNotes(notes.filter((n) => n.id !== id));

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* Titre */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-700">Mes Notes</h1>
        <p className="text-slate-400 text-sm mt-1">{notes.length} note(s)</p>
      </div>

      {/* Formulaire */}
      <NoteForm onAdd={addNote} />

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="🔍 Rechercher une note..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
      />

      {/* Grille de notes */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p className="text-4xl mb-3">📝</p>
          <p className="text-sm">Aucune note trouvée !</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={deleteNote} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;