import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  Search,
  Sun,
  Moon,
  LogOut,
  User,
  LayoutGrid,
  ChevronDown,
  Upload,
  FolderHeart,
  Heart,
  Images,
  Sparkles,
} from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import { useTheme } from "@/context/ThemeContext";
import logo from "@/assets/logo.png";

const Header = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [showMenu, setShowMenu] = useState(false);
  const [showTabs, setShowTabs] = useState(false);
  const location = useLocation();

  const user = {
    name: "John Doe",
    avatar: "https://avatars.githubusercontent.com/u/9919?s=200&v=4",
  };

  const navItems = [
    { name: "Gallery", path: "/", icon: Images },
    { name: "Milestones", path: "/milestones", icon: Sparkles },
    { name: "Upload", path: "/upload", icon: Upload },
    { name: "Albums", path: "/albums", icon: FolderHeart },
    { name: "Favorites", path: "/favorites", icon: Heart },
  ];

  const { keyword, setKeyword } = useSearch();

  // Tự đóng bar & menu user khi đổi trang
  useEffect(() => {
    setShowTabs(false);
    setShowMenu(false);
  }, [location.pathname]);

  const activeTab =
    navItems.find((item) =>
      item.path === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.path)
    )?.name ?? "Menu";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        darkMode
          ? "border-stone-800 bg-[#181614]/90 text-stone-100"
          : "border-[#ECE7E0] bg-white/90 text-[#262421]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Logo + Brand + Button bar (CHỈ MOBILE) */}
        <div className="flex items-center gap-2.5">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <img
              src={logo}
              alt="Kỷ Niệm"
              className="h-9 w-9 rounded-lg object-contain transition group-hover:opacity-90"
            />
            <span className="font-serif text-lg font-medium tracking-tight">Kỷ Niệm</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              setShowTabs((prev) => !prev);
              setShowMenu(false);
            }}
            aria-expanded={showTabs}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition md:hidden ${
              showTabs
                ? darkMode
                  ? "border-amber-300/60 bg-stone-800 text-amber-300"
                  : "border-[#9A6B4C] bg-[#FAF9F7] text-[#9A6B4C]"
                : darkMode
                  ? "border-stone-700 bg-stone-900/70 text-stone-200 hover:bg-stone-800"
                  : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421] hover:bg-[#F5F2ED]"
            }`}
          >
            <LayoutGrid size={14} />
            <span>{activeTab}</span>
            <ChevronDown
              size={14}
              className={`transition-transform ${showTabs ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Center: Desktop inline navigation (GIỮ NGUYÊN) */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative py-1 text-sm transition-colors ${
                  isActive
                    ? darkMode
                      ? "font-medium text-amber-300"
                      : "font-medium text-[#9A6B4C]"
                    : darkMode
                      ? "text-stone-400 hover:text-stone-100"
                      : "text-[#7A756E] hover:text-[#262421]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-[17px] h-[2px] rounded-full ${
                        darkMode ? "bg-amber-300" : "bg-[#9A6B4C]"
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search + Theme + User */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden sm:block">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9A948C]"
            />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Tìm tiêu đề hoặc mô tả..."
              className={`w-48 rounded-lg border py-1.5 pl-9 pr-3 text-sm transition focus:border-[#9A6B4C] focus:outline-none lg:w-60 ${
                darkMode
                  ? "border-stone-800 bg-stone-900/80 text-stone-100 placeholder:text-stone-500"
                  : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421] placeholder:text-[#9A948C]"
              }`}
            />
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            aria-pressed={darkMode}
            className={`rounded-lg p-2 transition ${
              darkMode
                ? "text-stone-300 hover:bg-stone-800"
                : "text-[#7A756E] hover:bg-[#F5F2ED] hover:text-[#262421]"
            }`}
          >
            {darkMode ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowMenu(!showMenu);
                setShowTabs(false);
              }}
              className={`flex items-center gap-2 rounded-lg px-2 py-1 transition ${
                darkMode ? "hover:bg-stone-800" : "hover:bg-[#F5F2ED]"
              }`}
            >
              <img
                src={user.avatar}
                alt="Avatar"
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="hidden text-sm font-medium sm:block">{user.name}</span>
            </button>

            {showMenu && (
              <div
                className={`absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border py-1 shadow-md ${
                  darkMode
                    ? "border-stone-800 bg-stone-900 text-stone-200"
                    : "border-[#ECE7E0] bg-white text-[#262421]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  className={`flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm ${
                    darkMode ? "hover:bg-stone-800" : "hover:bg-[#FAF9F7]"
                  }`}
                >
                  <User size={15} className="text-[#9A6B4C]" />
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  className={`flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm text-red-600 ${
                    darkMode ? "hover:bg-stone-800" : "hover:bg-[#FAF9F7]"
                  }`}
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Tabs Panel (CHỈ MOBILE) */}
      {showTabs && (
        <div
          className={`border-t px-4 py-3 md:hidden ${
            darkMode
              ? "border-stone-800 bg-[#181614] text-stone-100"
              : "border-[#ECE7E0] bg-[#FAF9F7]/95 text-[#262421]"
          }`}
        >
          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setShowTabs(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? darkMode
                          ? "border-amber-300/60 bg-amber-300/15 text-amber-300"
                          : "border-[#9A6B4C] bg-white text-[#9A6B4C]"
                        : darkMode
                          ? "border-stone-800 bg-stone-900 text-stone-300 hover:bg-stone-800"
                          : "border-[#E6E1DA] bg-white text-[#57534E] hover:border-[#9A6B4C]/50 hover:text-[#262421]"
                    }`
                  }
                >
                  <Icon size={15} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Search bar trên mobile nhỏ (< 640px) */}
          <div className="relative mt-3 sm:hidden">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9A948C]"
            />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Tìm tiêu đề hoặc mô tả..."
              className={`w-full rounded-lg border py-1.5 pl-9 pr-3 text-sm transition focus:border-[#9A6B4C] focus:outline-none ${
                darkMode
                  ? "border-stone-800 bg-stone-900 text-stone-100 placeholder:text-stone-500"
                  : "border-[#E6E1DA] bg-white text-[#262421] placeholder:text-[#9A948C]"
              }`}
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
