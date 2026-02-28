import { useState } from "react";

const categories = ["Alimentation", "Transport", "Logement", "Santé", "Loisirs", "Vêtements", "Autre"];

function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Alimentation");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount)) return;

    onAdd({
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      description,
      date: date || new Date().toISOString().split("T")[0],
    });

    setAmount("");
    setCategory("Alimentation");
    setDescription("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 mb-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-slate-700">Nouvelle dépense</h2>

      <div className="flex gap-3">
        <input
          type="number"
          placeholder="Montant (FCFA)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-slate-200 rounded-xl px-4 py-3 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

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
        + Ajouter la dépense
      </button>
    </form>
  );
}

export default ExpenseForm;