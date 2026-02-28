import useLocalStorage from "../hooks/useLocalStorage";
import ReminderForm from "../components/ReminderForm";
import ReminderItem from "../components/ReminderItem";

function Reminders() {
  const [reminders, setReminders] = useLocalStorage("seiflow-reminders", []);

  const addReminder = (reminder) => setReminders([...reminders, reminder]);
  const deleteReminder = (id) => setReminders(reminders.filter((r) => r.id !== id));

  const sorted = [...reminders].sort((a, b) => new Date(a.date) - new Date(b.date));

  const upcoming = sorted.filter((r) => new Date(r.date) > new Date());
  const past = sorted.filter((r) => new Date(r.date) <= new Date());

  return (
    <div className="max-w-2xl mx-auto">
      {/* Titre */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-700">Mes Rappels</h1>
        <p className="text-slate-400 text-sm mt-1">
          {upcoming.length} rappel(s) à venir
        </p>
      </div>

      {/* Formulaire */}
      <ReminderForm onAdd={addReminder} />

      {/* Rappels à venir */}
      {upcoming.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase mb-3">À venir</h2>
          <div className="flex flex-col gap-3">
            {upcoming.map((r) => (
              <ReminderItem key={r.id} reminder={r} onDelete={deleteReminder} />
            ))}
          </div>
        </div>
      )}

      {/* Rappels passés */}
      {past.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase mb-3">Passés</h2>
          <div className="flex flex-col gap-3">
            {past.map((r) => (
              <ReminderItem key={r.id} reminder={r} onDelete={deleteReminder} />
            ))}
          </div>
        </div>
      )}

      {reminders.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <p className="text-4xl mb-3">⏰</p>
          <p className="text-sm">Aucun rappel enregistré !</p>
        </div>
      )}
    </div>
  );
}

export default Reminders;