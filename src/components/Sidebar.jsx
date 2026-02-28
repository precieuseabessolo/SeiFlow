import { NavLink } from "react-router-dom";
import { MdDashboard, MdChecklist, MdAttachMoney, MdNotes, MdAlarm } from "react-icons/md";

const links = [
  { path: "/",          label: "Dashboard",  icon: <MdDashboard /> },
  { path: "/tasks",     label: "Tâches",     icon: <MdChecklist /> },
  { path: "/expenses",  label: "Dépenses",   icon: <MdAttachMoney /> },
  { path: "/notes",     label: "Notes",      icon: <MdNotes /> },
  { path: "/reminders", label: "Rappels",    icon: <MdAlarm /> },
];

function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-[#1e293b] text-white flex flex-col py-8 px-4 gap-2">
      {/* Logo */}
      <div className="text-2xl font-bold text-blue-400 mb-8 px-2">
        ⚡ SeiFlow
      </div>

      {/* Liens de navigation */}
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.path === "/"}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
            ${isActive
              ? "bg-blue-500 text-white shadow-lg"
              : "text-slate-400 hover:bg-slate-700 hover:text-white"
            }`
          }
        >
          <span className="text-xl">{link.icon}</span>
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;