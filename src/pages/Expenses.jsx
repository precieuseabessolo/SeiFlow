import useLocalStorage from "../hooks/useLocalStorage";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";

function Expenses() {
  const [expenses, setExpenses] = useLocalStorage("seiflow-expenses", []);

  const addExpense = (expense) => setExpenses([...expenses, expense]);
  const deleteExpense = (id) => setExpenses(expenses.filter((e) => e.id !== id));

  const totalMonth = expenses
    .filter((e) => e.date?.startsWith(new Date().toISOString().slice(0, 7)))
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Titre */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-700">Mes Dépenses</h1>
        <p className="text-slate-400 text-sm mt-1">
          Total ce mois-ci : <span className="text-blue-500 font-semibold">{totalMonth.toFixed(2)} FCFA</span>
        </p>
      </div>

      {/* Formulaire */}
      <ExpenseForm onAdd={addExpense} />

      {/* Graphique */}
      <ExpenseChart expenses={expenses} />

      {/* Liste */}
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </div>
  );
}

export default Expenses;