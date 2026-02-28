const priorityStyles = {
  haute:   "bg-red-100 text-red-600",
  moyenne: "bg-yellow-100 text-yellow-600",
  basse:   "bg-green-100 text-green-600",
};

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 transition-all ${task.completed ? "opacity-50" : ""}`}>
      
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="w-5 h-5 accent-blue-500 cursor-pointer"
      />

      {/* Contenu */}
      <div className="flex-1">
        <p className={`text-sm font-medium ${task.completed ? "line-through text-slate-400" : "text-slate-700"}`}>
          {task.title}
        </p>
        {task.date && (
          <p className="text-xs text-slate-400 mt-1">📅 {task.date}</p>
        )}
      </div>

      {/* Badge priorité */}
      <span className={`text-xs font-medium px-3 py-1 rounded-full ${priorityStyles[task.priority]}`}>
        {task.priority}
      </span>

      {/* Supprimer */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-slate-300 hover:text-red-400 text-lg transition-all"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskItem;