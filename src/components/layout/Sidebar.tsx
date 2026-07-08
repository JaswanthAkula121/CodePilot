import {
  LayoutDashboard,
  Route,
  Code2,
  BarChart3,
  FileText,
  Target,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Roadmaps", path: "/roadmaps", icon: Route },
  { name: "Practice", path: "/practice", icon: Code2 },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Notes", path: "/notes", icon: FileText },
  { name: "Goals", path: "/goals", icon: Target },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="px-6 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">CodePilot</h1>
        <p className="text-sm text-slate-400">
          Coding Interview Platform
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}