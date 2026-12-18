import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
var AdminLayout = function () {
    return (_jsxs("div", { className: "flex min-h-screen bg-gray-50", children: [_jsx(AdminSidebar, {}), _jsxs("div", { className: "flex flex-1 flex-col", children: [_jsx(AdminHeader, {}), _jsxs("main", { className: "flex-1 p-6", children: [_jsx(Outlet, {}), " "] })] })] }));
};
export default AdminLayout;
