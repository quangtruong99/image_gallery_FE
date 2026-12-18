import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/admin/AdminSidebar.tsx
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Image, Folder } from "lucide-react";
var navItems = [
    { label: "Dashboard", path: "/admin/dashboard", icon: _jsx(LayoutDashboard, { size: 18 }) },
    { label: "Photos", path: "/admin/photos", icon: _jsx(Image, { size: 18 }) },
    { label: "Albums", path: "/admin/albums", icon: _jsx(Folder, { size: 18 }) },
];
var AdminSidebar = function () {
    return (_jsxs("aside", { className: "flex w-56 flex-col border-r bg-white shadow-lg", children: [_jsx("div", { className: "border-b p-4", children: _jsx("h1", { className: "text-lg font-semibold text-blue-600", children: "Admin Panel" }) }), _jsx("nav", { className: "flex-1 space-y-1 p-3", children: navItems.map(function (_a) {
                    var label = _a.label, path = _a.path, icon = _a.icon;
                    return (_jsxs(NavLink, { to: path, className: function (_a) {
                            var isActive = _a.isActive;
                            return "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ".concat(isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-100");
                        }, children: [icon, label] }, path));
                }) })] }));
};
export default AdminSidebar;
