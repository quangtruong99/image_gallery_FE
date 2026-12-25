import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Albums from "./pages/Albums";
import AdminLayout from "./layouts/AdminLayout";
import AlbumManager from "./pages/admin/AlbumManager";
import Header from "./components/Header";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Album from "./pages/Album";
import Favorites from "./pages/Favorites";
import Dashboard from "./pages/admin/Dashboard";
import PhotoManager from "./pages/admin/PhotoManager";
import Milestones from "@/pages/Milestones";
import { useTheme } from "./context/ThemeContext";

function AppRoutes() {
  const location = useLocation();
  const { darkMode } = useTheme();
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div
      className={
        isAdminRoute
          ? "min-h-screen bg-gray-50 text-gray-900"
          : "min-h-screen bg-[#FAF9F7] text-[#262421] transition-colors dark:bg-[#181614] dark:text-stone-100"
      }
    >
      {!isAdminRoute && <Header />}

      <main className="mx-auto max-w-7xl gap-6 px-4 sm:px-6">
        <Routes>
          {/* ---------- User routes ---------- */}
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/albums/:id" element={<Album />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/milestones" element={<Milestones darkMode={darkMode} />} />

          {/* ---------- Admin routes ---------- */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="photos" element={<PhotoManager />} />
            <Route path="albums" element={<AlbumManager />} />
          </Route>

          {/* ---------- 404 fallback ---------- */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
