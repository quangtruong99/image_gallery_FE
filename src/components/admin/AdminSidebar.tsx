// src/components/admin/AdminSidebar.tsx
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Image, Folder } from "lucide-react";
import type { JSX } from "react";

interface NavItem {
  label: string;
  path: string;
  icon: JSX.Element;
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
  { label: "Photos", path: "/admin/photos", icon: <Image size={18} /> },
  { label: "Albums", path: "/admin/albums", icon: <Folder size={18} /> },
];

const AdminSidebar = () => {
  return (
    <aside className="flex w-56 flex-col border-r bg-white shadow-lg">
      <div className="border-b p-4">
        <h1 className="text-lg font-semibold text-blue-600">Admin Panel</h1>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(({ label, path, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            {icon}
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
