import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/admin/AdminHeader.tsx
import { Bell, User } from "lucide-react";
var AdminHeader = function () {
    return (_jsxs("header", { className: "flex items-center justify-between border-b bg-white px-6 py-3 shadow-sm", children: [_jsx("h2", { className: "text-lg font-semibold text-gray-700", children: "Admin Dashboard" }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsxs("button", { className: "relative", children: [_jsx(Bell, { className: "text-gray-600", size: 20 }), _jsx("span", { className: "absolute right-0 top-0 block h-2 w-2 rounded-full bg-red-500" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-gray-300", children: _jsx(User, { className: "text-gray-600", size: 18 }) }), _jsx("span", { className: "text-sm font-medium text-gray-700", children: "Admin" })] })] })] }));
};
export default AdminHeader;
