import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <Search size={20} className="text-slate-500" />

        <input
          type="text"
          placeholder="Search problems, roadmaps..."
          className="w-80 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <Bell
          size={22}
          className="cursor-pointer text-slate-600 hover:text-blue-600"
        />

        <UserCircle
          size={34}
          className="cursor-pointer text-slate-700"
        />
      </div>
    </header>
  );
}