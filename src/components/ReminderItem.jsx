function ReminderItem({ reminder, onDelete }) {
  const now = new Date();
  const reminderDate = new Date(reminder.date);
  const diffMs = reminderDate - now;
  const diffHours = diffMs / (1000 * 60 * 60);
  const isPast = diffMs < 0;
  const isUrgent = diffHours > 0 && diffHours <= 24;

  const formattedDate = reminderDate.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 border-l-4 ${
      isPast ? "border-slate-300 opacity-50" :
      isUrgent ? "border-red-400" :
      "border-blue-400"
    }`}>
      {/* Icône */}
      <div className="text-2xl">
        {isPast ? "✅" : isUrgent ? "🔔" : "⏰"}
      </div>

      {/* Contenu */}
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-700">{reminder.title}</p>
        {reminder.description && (
          <p className="text-xs text-slate-400 mt-1">{reminder.description}</p>
        )}
        <p className={`text-xs mt-1 font-medium ${
          isPast ? "text-slate-400" :
          isUrgent ? "text-red-400" :
          "text-blue-400"
        }`}>
          📅 {formattedDate}
          {isUrgent && " — Bientôt !"}
          {isPast && " — Passé"}
        </p>
      </div>

      {/* Supprimer */}
      <button
        onClick={() => onDelete(reminder.id)}
        className="text-slate-300 hover:text-red-400 text-lg transition-all"
      >
        ✕
      </button>
    </div>
  );
}

export default ReminderItem;