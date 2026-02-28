import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6"];

function Dashboard() {
  const tasks = JSON.parse(localStorage.getItem("seiflow-tasks") || "[]");
  const expenses = JSON.parse(localStorage.getItem("seiflow-expenses") || "[]");
  const notes = JSON.parse(localStorage.getItem("seiflow-notes") || "[]");
  const reminders = JSON.parse(localStorage.getItem("seiflow-reminders") || "[]");

  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const doneTasks = tasks.filter((t) => t.completed).length;

  const totalMonth = expenses
    .filter((e) => e.date?.startsWith(new Date().toISOString().slice(0, 7)))
    .reduce((sum, e) => sum + e.amount, 0);

  const upcomingReminders = reminders
    .filter((r) => new Date(r.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const chartData = expenses.reduce((acc, expense) => {
    const existing = acc.find((item) => item.name === expense.category);
    if (existing) existing.value += expense.amount;
    else acc.push({ name: expense.category, value: expense.amount });
    return acc;
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Titre */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-700">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Vue d'ensemble de ta journée</p>
      </div>

      {/* Cartes résumé */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-3xl mb-2">✅</p>
          <p className="text-2xl font-bold text-slate-700">{pendingTasks}</p>
          <p className="text-xs text-slate-400 mt-1">Tâches restantes</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-3xl mb-2">🎯</p>
          <p className="text-2xl font-bold text-slate-700">{doneTasks}</p>
          <p className="text-xs text-slate-400 mt-1">Tâches terminées</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-3xl mb-2">💰</p>
          <p className="text-2xl font-bold text-blue-500">{totalMonth.toFixed(0)}€</p>
          <p className="text-xs text-slate-400 mt-1">Dépenses ce mois</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-3xl mb-2">📝</p>
          <p className="text-2xl font-bold text-slate-700">{notes.length}</p>
          <p className="text-xs text-slate-400 mt-1">Notes créées</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique dépenses */}
        {chartData.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">Dépenses par catégorie</h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {chartData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toFixed(2)} €`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Prochains rappels */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Prochains rappels</h2>
          {upcomingReminders.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="text-3xl mb-2">⏰</p>
              <p className="text-sm">Aucun rappel à venir</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {upcomingReminders.map((r) => (
                <div key={r.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <span className="text-xl">🔔</span>
                  <div>
                    <p className="text-sm font-medium text-slate-700">{r.title}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(r.date).toLocaleString("fr-FR", {
                        day: "2-digit", month: "short",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tâches récentes */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Tâches récentes</h2>
          {tasks.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="text-3xl mb-2">✅</p>
              <p className="text-sm">Aucune tâche créée</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {tasks.slice(0, 5).map((t) => (
                <div key={t.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <span>{t.completed ? "✅" : "⬜"}</span>
                  <p className={`text-sm ${t.completed ? "line-through text-slate-400" : "text-slate-700"}`}>
                    {t.title}
                  </p>
                  <span className={`ml-auto text-xs px-2 py-1 rounded-full ${
                    t.priority === "haute" ? "bg-red-100 text-red-500" :
                    t.priority === "moyenne" ? "bg-yellow-100 text-yellow-500" :
                    "bg-green-100 text-green-500"
                  }`}>
                    {t.priority}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;