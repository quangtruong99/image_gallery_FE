import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Search, Sun, Moon, LogOut, User } from "lucide-react";
import { useSearch } from "../context/SearchContext";
import logo from "../assets/logo.png";
var Header = function () {
    var _a = useState(false), darkMode = _a[0], setDarkMode = _a[1];
    var _b = useState(false), showMenu = _b[0], setShowMenu = _b[1];
    var user = {
        name: "John Doe",
        avatar: "https://avatars.githubusercontent.com/u/9919?s=200&v=4",
    };
    var navItems = [
        { name: "Gallery", path: "/" },
        { name: "Upload", path: "/upload" },
        { name: "Albums", path: "/albums" },
        { name: "Favorites", path: "/favorites" },
    ];
    var _c = useSearch(), keyword = _c.keyword, setKeyword = _c.setKeyword;
    return (_jsx("header", { className: "sticky top-0 z-50 border-b backdrop-blur-md transition-colors ".concat(darkMode
            ? "border-stone-800 bg-[#181614]/90 text-stone-100"
            : "border-[#ECE7E0] bg-white/90 text-[#262421]"), children: _jsxs("div", { className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6", children: [_jsxs(Link, { to: "/", className: "group flex shrink-0 items-center gap-2.5", children: [_jsx("img", { src: logo, alt: "K\u1EF7 Ni\u1EC7m", className: "h-9 w-9 rounded-lg object-contain transition group-hover:opacity-90" }), _jsx("span", { className: "font-serif text-lg font-medium tracking-tight", children: "K\u1EF7 Ni\u1EC7m" })] }), _jsx("nav", { className: "hidden items-center gap-7 md:flex", children: navItems.map(function (item) { return (_jsx(NavLink, { to: item.path, end: item.path === "/", className: function (_a) {
                            var isActive = _a.isActive;
                            return "relative py-1 text-sm transition-colors ".concat(isActive
                                ? darkMode
                                    ? "font-medium text-amber-300"
                                    : "font-medium text-[#9A6B4C]"
                                : darkMode
                                    ? "text-stone-400 hover:text-stone-100"
                                    : "text-[#7A756E] hover:text-[#262421]");
                        }, children: function (_a) {
                            var isActive = _a.isActive;
                            return (_jsxs(_Fragment, { children: [_jsx("span", { children: item.name }), isActive && (_jsx("span", { className: "absolute inset-x-0 -bottom-[17px] h-[2px] rounded-full ".concat(darkMode ? "bg-amber-300" : "bg-[#9A6B4C]") }))] }));
                        } }, item.name)); }) }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsxs("div", { className: "relative hidden sm:block", children: [_jsx(Search, { size: 15, className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9A948C]" }), _jsx("input", { type: "text", value: keyword, onChange: function (e) { return setKeyword(e.target.value); }, placeholder: "T\u00ECm ti\u00EAu \u0111\u1EC1 ho\u1EB7c m\u00F4 t\u1EA3...", className: "w-48 rounded-lg border py-1.5 pl-9 pr-3 text-sm transition focus:border-[#9A6B4C] focus:outline-none lg:w-60 ".concat(darkMode
                                        ? "border-stone-800 bg-stone-900/80 text-stone-100 placeholder:text-stone-500"
                                        : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421] placeholder:text-[#9A948C]") })] }), _jsx("button", { type: "button", onClick: function () { return setDarkMode(!darkMode); }, "aria-label": "Toggle dark mode", className: "rounded-lg p-2 transition ".concat(darkMode
                                ? "text-stone-300 hover:bg-stone-800"
                                : "text-[#7A756E] hover:bg-[#F5F2ED] hover:text-[#262421]"), children: darkMode ? _jsx(Moon, { size: 17 }) : _jsx(Sun, { size: 17 }) }), _jsxs("div", { className: "relative", children: [_jsxs("button", { type: "button", onClick: function () { return setShowMenu(!showMenu); }, className: "flex items-center gap-2 rounded-lg px-2 py-1 transition ".concat(darkMode ? "hover:bg-stone-800" : "hover:bg-[#F5F2ED]"), children: [_jsx("img", { src: user.avatar, alt: "Avatar", className: "h-7 w-7 rounded-full object-cover" }), _jsx("span", { className: "hidden text-sm font-medium sm:block", children: user.name })] }), showMenu && (_jsxs("div", { className: "absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border py-1 shadow-md ".concat(darkMode
                                        ? "border-stone-800 bg-stone-900 text-stone-200"
                                        : "border-[#ECE7E0] bg-white text-[#262421]"), children: [_jsxs("button", { type: "button", onClick: function () { return setShowMenu(false); }, className: "flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm ".concat(darkMode ? "hover:bg-stone-800" : "hover:bg-[#FAF9F7]"), children: [_jsx(User, { size: 15, className: "text-[#9A6B4C]" }), _jsx("span", { children: "Profile" })] }), _jsxs("button", { type: "button", onClick: function () { return setShowMenu(false); }, className: "flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm text-red-600 ".concat(darkMode ? "hover:bg-stone-800" : "hover:bg-[#FAF9F7]"), children: [_jsx(LogOut, { size: 15 }), _jsx("span", { children: "Logout" })] })] }))] })] })] }) }));
};
export default Header;
