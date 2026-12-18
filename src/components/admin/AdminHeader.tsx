// src/components/admin/AdminHeader.tsx
import { Bell, User } from "lucide-react";

const AdminHeader = () => {
  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-3 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-700">Admin Dashboard</h2>
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell className="text-gray-600" size={20} />
          <span className="absolute right-0 top-0 block h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
            <User className="text-gray-600" size={18} />
          </div>
          <span className="text-sm font-medium text-gray-700">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
