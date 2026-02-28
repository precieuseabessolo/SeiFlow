function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <p className="text-4xl mb-3">💸</p>
        <p className="text-sm">Aucune dépense enregistrée !</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {expenses.map((expense) => (
        <div key={expense.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-700">{expense.category}</p>
            {expense.description && (
              <p className="text-xs text-slate-400 mt-1">{expense.description}</p>
            )}
            <p className="text-xs text-slate-400 mt-1">📅 {expense.date}</p>
          </div>
          <span className="text-blue-500 font-bold text-sm">
            {expense.amount.toFixed(2)} FCFA
          </span>
          <button
            onClick={() => onDelete(expense.id)}
            className="text-slate-300 hover:text-red-400 text-lg transition-all"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;