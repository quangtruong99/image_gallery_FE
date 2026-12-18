var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import axios from "axios";
import { Image, Folder, Heart, Clock, PlusCircle, Trash2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, } from "recharts";
import { useNavigate } from "react-router-dom";
import { API_URL } from "@/config/api";
var Dashboard = function () {
    var _a = useState({
        totalPhotos: 0,
        totalAlbums: 0,
        likedPhotos: 0,
        recentPhotos: 0,
    }), stats = _a[0], setStats = _a[1];
    var _b = useState([]), chartData = _b[0], setChartData = _b[1];
    var _c = useState([]), recentPhotos = _c[0], setRecentPhotos = _c[1];
    var _d = useState(true), loading = _d[0], setLoading = _d[1];
    var navigate = useNavigate();
    useEffect(function () {
        var fetchDashboardData = function () { return __awaiter(void 0, void 0, void 0, function () {
            var _a, photosRes, albumsRes, photos, albums, todayStr_1, recentToday, uploadsByDate, chartPoints, sortedRecentPhotos, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, 3, 4]);
                        return [4 /*yield*/, Promise.all([
                                axios.get("".concat(API_URL, "/api/photos")),
                                axios.get("".concat(API_URL, "/api/albums")),
                            ])];
                    case 1:
                        _a = _b.sent(), photosRes = _a[0], albumsRes = _a[1];
                        photos = photosRes.data;
                        albums = albumsRes.data;
                        todayStr_1 = new Date().toDateString();
                        recentToday = photos.filter(function (p) { return new Date(p.createdAt).toDateString() === todayStr_1; });
                        uploadsByDate = photos.reduce(function (acc, photo) {
                            var _a;
                            var date = new Date(photo.createdAt).toLocaleDateString("vi-VN");
                            acc[date] = ((_a = acc[date]) !== null && _a !== void 0 ? _a : 0) + 1;
                            return acc;
                        }, {});
                        chartPoints = Object.entries(uploadsByDate)
                            .map(function (_a) {
                            var date = _a[0], count = _a[1];
                            return ({ date: date, count: count });
                        })
                            .sort(function (a, b) { return new Date(a.date).getTime() - new Date(b.date).getTime(); });
                        sortedRecentPhotos = __spreadArray([], photos, true).sort(function (a, b) { return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); })
                            .slice(0, 6);
                        setStats({
                            totalPhotos: photos.length,
                            totalAlbums: albums.length,
                            likedPhotos: photos.filter(function (p) { return p.liked; }).length,
                            recentPhotos: recentToday.length,
                        });
                        setChartData(chartPoints);
                        setRecentPhotos(sortedRecentPhotos);
                        return [3 /*break*/, 4];
                    case 2:
                        error_1 = _b.sent();
                        console.error("Failed to load dashboard data", error_1);
                        return [3 /*break*/, 4];
                    case 3:
                        setLoading(false);
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        fetchDashboardData();
    }, []);
    if (loading)
        return _jsx("p", { className: "text-sm text-gray-500", children: "\u0110ang t\u1EA3i d\u1EEF li\u1EC7u..." });
    var statCards = [
        {
            title: "Tổng số ảnh",
            value: stats.totalPhotos,
            icon: _jsx(Image, { className: "text-blue-500" }),
        },
        {
            title: "Tổng số album",
            value: stats.totalAlbums,
            icon: _jsx(Folder, { className: "text-green-500" }),
        },
        {
            title: "Ảnh được thích",
            value: stats.likedPhotos,
            icon: _jsx(Heart, { className: "text-pink-500" }),
        },
        {
            title: "Ảnh mới hôm nay",
            value: stats.recentPhotos,
            icon: _jsx(Clock, { className: "text-orange-500" }),
        },
    ];
    var quickActions = [
        {
            label: "Tải ảnh mới",
            icon: _jsx(PlusCircle, {}),
            onClick: function () { return navigate("/admin/upload"); },
        },
        { label: "Quản lý ảnh", icon: _jsx(Image, {}), onClick: function () { return navigate("/admin/photos"); } },
        {
            label: "Quản lý album",
            icon: _jsx(Folder, {}),
            onClick: function () { return navigate("/admin/albums"); },
        },
        {
            label: "Dọn ảnh rác",
            icon: _jsx(Trash2, {}),
            onClick: function () { return alert("Chức năng đang phát triển..."); },
        },
    ];
    return (_jsxs("div", { className: "space-y-10", children: [_jsx("h2", { className: "mb-6 text-2xl font-bold text-gray-800", children: "\uD83D\uDCCA Trang t\u1ED5ng quan Admin" }), _jsx("div", { className: "grid grid-cols-2 gap-6 md:grid-cols-4", children: statCards.map(function (_a) {
                    var title = _a.title, value = _a.value, icon = _a.icon;
                    return (_jsxs("div", { className: "flex flex-col items-center justify-center rounded-xl bg-white p-6 shadow transition hover:shadow-md", children: [icon, _jsx("h3", { className: "mt-2 text-sm text-gray-600", children: title }), _jsx("p", { className: "mt-1 text-xl font-semibold text-gray-800", children: value })] }, title));
                }) }), _jsxs("div", { className: "rounded-xl bg-white p-6 shadow", children: [_jsx("h3", { className: "mb-4 text-lg font-semibold text-gray-700", children: "\uD83D\uDCC8 L\u01B0\u1EE3ng \u1EA3nh t\u1EA3i l\u00EAn theo ng\u00E0y" }), _jsx(ResponsiveContainer, { width: "100%", height: 300, children: _jsxs(LineChart, { data: chartData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "date" }), _jsx(YAxis, { allowDecimals: false }), _jsx(Tooltip, {}), _jsx(Line, { type: "monotone", dataKey: "count", stroke: "#3b82f6", strokeWidth: 2 })] }) })] }), _jsxs("div", { children: [_jsx("h3", { className: "mb-3 text-lg font-semibold text-gray-700", children: "\uD83D\uDDBC \u1EA2nh m\u1EDBi t\u1EA3i l\u00EAn g\u1EA7n \u0111\u00E2y" }), _jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6", children: recentPhotos.map(function (photo) { return (_jsx("img", { src: photo.url, alt: photo.title, className: "h-28 w-full rounded-lg object-cover transition hover:scale-105" }, photo.id)); }) })] }), _jsxs("div", { children: [_jsx("h3", { className: "mb-3 text-lg font-semibold text-gray-700", children: "\u2699\uFE0F Thao t\u00E1c nhanh" }), _jsx("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-4", children: quickActions.map(function (_a) {
                            var label = _a.label, icon = _a.icon, onClick = _a.onClick;
                            return (_jsxs("button", { onClick: onClick, className: "flex flex-col items-center justify-center rounded-xl bg-white p-4 shadow transition hover:bg-blue-50 hover:shadow-md", children: [_jsx("div", { className: "mb-2 text-blue-600", children: icon }), _jsx("span", { className: "text-sm font-medium text-gray-700", children: label })] }, label));
                        }) })] })] }));
};
export default Dashboard;
