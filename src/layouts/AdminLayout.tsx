import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import type { JSX } from "react";

const AdminLayout = (): JSX.Element => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 p-6">
          <Outlet /> {/* ✅ hiển thị nội dung con */}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
