import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, } from "react-router-dom";
import Albums from "./pages/Albums";
import AdminLayout from "./layouts/AdminLayout";
import AlbumManager from "./pages/admin/AlbumManager";
import Header from "./components/Header";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Album from "./pages/Album";
import Favorites from "./components/Favorites";
import Dashboard from "./pages/admin/Dashboard";
import PhotoManager from "./pages/admin/PhotoManager";
import { useEffect } from "react";
import Milestones from "@/pages/Milestones";
/**
 * Tách phần Routes riêng để dùng useLocation dễ hơn
 */
function AppRoutes() {
    var location = useLocation();
    var isAdminRoute = location.pathname.startsWith("/admin");
    useEffect(function () {
        window.scrollTo(0, 0);
    }, [location.pathname]);
    return (_jsxs("div", { className: "min-h-screen bg-gray-50", children: [!isAdminRoute && _jsx(Header, {}), _jsx("main", { className: "mx-auto max-w-7xl gap-6 px-4 sm:px-6", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/upload", element: _jsx(Upload, {}) }), _jsx(Route, { path: "/albums", element: _jsx(Albums, {}) }), _jsx(Route, { path: "/albums/:id", element: _jsx(Album, {}) }), _jsx(Route, { path: "/favorites", element: _jsx(Favorites, {}) }), _jsx(Route, { path: "/milestones", element: _jsx(Milestones, {}) }), _jsxs(Route, { path: "/admin", element: _jsx(AdminLayout, {}), children: [_jsx(Route, { index: true, element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "photos", element: _jsx(PhotoManager, {}) }), _jsx(Route, { path: "albums", element: _jsx(AlbumManager, {}) })] }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) })] }));
}
export default function App() {
    return (_jsx(Router, { children: _jsx(AppRoutes, {}) }));
}
