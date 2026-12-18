var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import axios from "axios";
import { albumService } from "@/services/albumService";
import { API_URL } from "@/config/api";
var Albums = function () {
    var navigate = useNavigate();
    var _a = useState([]), albums = _a[0], setAlbums = _a[1];
    var _b = useState(false), showModal = _b[0], setShowModal = _b[1];
    var _c = useState({ name: "", type: "Nature" }), newAlbum = _c[0], setNewAlbum = _c[1];
    var _d = useState(false), loading = _d[0], setLoading = _d[1];
    // ✅ Fetch albums from API
    useEffect(function () {
        var fetchAlbums = function () { return __awaiter(void 0, void 0, void 0, function () {
            var res, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, albumService.getAll()];
                    case 1:
                        res = _a.sent();
                        setAlbums(res.albums);
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _a.sent();
                        console.error("Failed to fetch albums:", err_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        fetchAlbums();
    }, []);
    // ✅ Create album via API
    var handleCreateAlbum = function () { return __awaiter(void 0, void 0, void 0, function () {
        var res_1, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!newAlbum.name.trim())
                        return [2 /*return*/];
                    setLoading(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, axios.post("".concat(API_URL, "/api/albums"), newAlbum)];
                case 2:
                    res_1 = _a.sent();
                    // Add new album into state
                    setAlbums(function (prev) { return __spreadArray([res_1.data], prev, true); });
                    setShowModal(false);
                    setNewAlbum({ name: "", type: "Nature" });
                    return [3 /*break*/, 5];
                case 3:
                    err_2 = _a.sent();
                    console.error("Failed to create album:", err_2);
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var handleAlbumClick = function (id) {
        navigate("/albums/".concat(id));
    };
    // ✅ Generate random cover by type
    var getCover = function (type) {
        switch (type) {
            case "Pets":
                return "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600";
            case "Travel":
                return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600";
            case "Family":
                return "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600";
            default:
                return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600";
        }
    };
    return (_jsxs("div", { children: [_jsxs("div", { className: "mb-6 flex items-center justify-between", children: [_jsx("h2", { className: "pt-6 font-serif text-2xl font-semibold text-[#262421]", children: "Albums" }), _jsxs("button", { onClick: function () { return setShowModal(true); }, className: "flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700", children: [_jsx(Plus, { size: 18 }), _jsx("span", { children: "Create Album" })] })] }), _jsx("div", { className: "grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5", children: albums.map(function (album) {
                    var _a;
                    return (_jsxs("div", { onClick: function () { return handleAlbumClick(album._id); }, className: "cursor-pointer overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-md", children: [_jsxs("div", { className: "relative h-40", children: [_jsx("img", { src: getCover(album.type), alt: album.name, className: "h-full w-full object-cover" }), _jsx("div", { className: "absolute bottom-0 left-0 right-0 bg-black/50 py-1 text-center text-sm font-medium text-white", children: album.name })] }), _jsx("div", { className: "p-2 text-xs text-gray-500", children: (_a = album.createdAt) === null || _a === void 0 ? void 0 : _a.split("T")[0] })] }, album._id));
                }) }), showModal && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40", children: _jsxs("div", { className: "w-80 rounded-2xl bg-white p-6 shadow-lg", children: [_jsx("h3", { className: "mb-4 text-lg font-semibold text-gray-800", children: "Create New Album" }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { children: [_jsx("label", { className: "mb-1 block text-sm text-gray-600", children: "Album Name" }), _jsx("input", { type: "text", value: newAlbum.name, onChange: function (e) { return setNewAlbum(__assign(__assign({}, newAlbum), { name: e.target.value })); }, className: "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400", placeholder: "Enter album name" })] }), _jsxs("div", { children: [_jsx("label", { className: "mb-1 block text-sm text-gray-600", children: "Type" }), _jsxs("select", { value: newAlbum.type, onChange: function (e) { return setNewAlbum(__assign(__assign({}, newAlbum), { type: e.target.value })); }, className: "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400", children: [_jsx("option", { children: "Nature" }), _jsx("option", { children: "Pets" }), _jsx("option", { children: "Travel" }), _jsx("option", { children: "Family" })] })] })] }), _jsxs("div", { className: "mt-5 flex justify-end gap-3", children: [_jsx("button", { onClick: function () { return setShowModal(false); }, className: "rounded-lg px-4 py-2 text-gray-600 hover:bg-gray-100", children: "Cancel" }), _jsx("button", { onClick: handleCreateAlbum, disabled: loading, className: "rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 ".concat(loading && "cursor-not-allowed opacity-60"), children: loading ? "Creating..." : "Create" })] })] }) }))] }));
};
export default Albums;
