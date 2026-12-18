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
import { useEffect, useState, useRef, useCallback } from "react";
import { Trash2 } from "lucide-react";
import { Dialog } from "@headlessui/react";
import ImageCard from "../components/ImageGrid";
import { useSearch } from "../context/SearchContext";
import axios from "axios";
import PhotoDialog from "../components/PhotoDialog";
import { formatDate } from "../utils/format";
import { photoService } from "@/services/photoService";
import { API_URL } from "@/config/api";
var Home = function () {
    var _a = useState([]), photos = _a[0], setPhotos = _a[1];
    var _b = useState(""), dateFilter = _b[0], setDateFilter = _b[1];
    var _c = useState(null), selected = _c[0], setSelected = _c[1];
    var keyword = useSearch().keyword;
    var _d = useState(false), isDeleteMode = _d[0], setIsDeleteMode = _d[1];
    var _e = useState([]), selectedIds = _e[0], setSelectedIds = _e[1];
    var _f = useState(false), showConfirm = _f[0], setShowConfirm = _f[1];
    var _g = useState(1), page = _g[0], setPage = _g[1];
    var _h = useState(true), hasMore = _h[0], setHasMore = _h[1];
    var _j = useState(false), loading = _j[0], setLoading = _j[1];
    var _k = useState(0), reloadTick = _k[0], setReloadTick = _k[1];
    var loaderRef = useRef(null);
    var convertData = function (data) {
        return data.map(function (item) { return (__assign(__assign({}, item), { id: item._id, createdAt: formatDate(item.createdAt) })); });
    };
    var fetchPhotos = useCallback(function () { return __awaiter(void 0, void 0, void 0, function () {
        var res, converted_1, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (loading || !hasMore)
                        return [2 /*return*/];
                    setLoading(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, axios.get("".concat(API_URL, "/api/photos"), {
                            params: { page: page, limit: 12 },
                        })];
                case 2:
                    res = _a.sent();
                    converted_1 = convertData(res.data.photos || []);
                    setPhotos(function (prev) {
                        var merged = page === 1 ? converted_1 : __spreadArray(__spreadArray([], prev, true), converted_1, true);
                        return merged.filter(function (photo, index, self) { return index === self.findIndex(function (p) { return p.id === photo.id; }); });
                    });
                    setHasMore(Boolean(res.data.hasMore));
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _a.sent();
                    console.error("Failed to fetch photos:", err_1);
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [page, hasMore, loading]);
    useEffect(function () {
        fetchPhotos();
    }, [page, reloadTick]);
    useEffect(function () {
        var observer = new IntersectionObserver(function (entries) {
            var first = entries[0];
            if (first.isIntersecting && hasMore && !loading) {
                setPage(function (prev) { return prev + 1; });
            }
        }, { threshold: 1.0 });
        var currentLoader = loaderRef.current;
        if (currentLoader)
            observer.observe(currentLoader);
        return function () {
            if (currentLoader)
                observer.unobserve(currentLoader);
        };
    }, [hasMore, loading]);
    var handleSearch = function () { return __awaiter(void 0, void 0, void 0, function () {
        var params, res, converted, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    params = {};
                    if (dateFilter)
                        params.date = dateFilter;
                    return [4 /*yield*/, axios.get("".concat(API_URL, "/api/photos"), { params: params })];
                case 1:
                    res = _a.sent();
                    converted = convertData(res.data.photos || res.data || []);
                    setPhotos(converted);
                    setPage(1);
                    setHasMore(false);
                    return [3 /*break*/, 3];
                case 2:
                    err_2 = _a.sent();
                    console.error("Search failed:", err_2);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var toggleLike = function (id) { return __awaiter(void 0, void 0, void 0, function () {
        var res_1, err_3;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, photoService.toggleLike(id)];
                case 1:
                    res_1 = _a.sent();
                    setPhotos(function (prev) {
                        return prev.map(function (p) { return (p.id === id ? __assign(__assign({}, p), { liked: res_1.liked }) : p); });
                    });
                    setSelected(function (prev) {
                        return prev && prev.id === id ? __assign(__assign({}, prev), { liked: res_1.liked }) : prev;
                    });
                    return [3 /*break*/, 3];
                case 2:
                    err_3 = _a.sent();
                    console.error("Failed to toggle like:", err_3);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var toggleSelectPhoto = function (id) {
        setSelectedIds(function (prev) {
            return prev.includes(id) ? prev.filter(function (i) { return i !== id; }) : __spreadArray(__spreadArray([], prev, true), [id], false);
        });
    };
    var handleDeleteMode = function () {
        if (isDeleteMode && selectedIds.length > 0) {
            setShowConfirm(true);
        }
        else {
            setIsDeleteMode(!isDeleteMode);
            setSelectedIds([]);
        }
    };
    var handleConfirmDelete = function () { return __awaiter(void 0, void 0, void 0, function () {
        var err_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, axios.post("".concat(API_URL, "/api/photos/delete-many"), {
                            ids: selectedIds,
                        })];
                case 1:
                    _a.sent();
                    setShowConfirm(false);
                    setIsDeleteMode(false);
                    setSelectedIds([]);
                    setSelected(null);
                    setPhotos([]);
                    setHasMore(true);
                    setPage(1);
                    setReloadTick(function (t) { return t + 1; });
                    return [3 /*break*/, 3];
                case 2:
                    err_4 = _a.sent();
                    console.error("Failed to delete photos:", err_4);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var filteredPhotos = photos.filter(function (p) {
        var _a, _b;
        return ((_a = p.title) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(keyword.toLowerCase())) ||
            ((_b = p.description) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(keyword.toLowerCase()));
    });
    return (_jsxs("div", { className: "relative", children: [_jsxs("div", { className: "mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center", children: [_jsxs("div", { className: "pt-6", children: [_jsx("h2", { className: "font-serif text-2xl font-semibold text-[#262421]", children: "Gallery" }), _jsx("p", { className: "text-xs text-[#8A847C]", children: "L\u01B0u gi\u1EEF t\u1EEBng kho\u1EA3nh kh\u1EAFc \u0111\u00E1ng nh\u1EDB c\u1EE7a gia \u0111\u00ECnh" })] }), _jsx("div", { className: "flex flex-wrap items-center gap-2.5", children: _jsxs("button", { type: "button", onClick: handleDeleteMode, className: "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition ".concat(isDeleteMode
                                ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                                : "border-[#E6E1DA] bg-white text-[#7A756E] hover:bg-[#FAF9F7] hover:text-[#262421]"), children: [_jsx(Trash2, { size: 15 }), isDeleteMode ? (_jsx("span", { children: isDeleteMode
                                        ? selectedIds.length > 0
                                            ? "Delete (".concat(selectedIds.length, ")")
                                            : "Cancel"
                                        : "" })) : ("")] }) })] }), filteredPhotos.length === 0 ? (_jsxs("div", { className: "flex flex-col items-center justify-center rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center", children: [_jsx("p", { className: "font-serif text-base text-[#2D2A26]", children: "Ch\u01B0a c\u00F3 k\u1EF7 ni\u1EC7m n\u00E0o." }), _jsx("p", { className: "mt-1 text-sm text-[#7A7267]", children: "Th\u1EED \u0111\u1ED5i b\u1ED9 l\u1ECDc ho\u1EB7c t\u1EA3i l\u00EAn \u1EA3nh / video m\u1EDBi nh\u00E9." })] })) : (_jsx("div", { className: "columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4", children: filteredPhotos.map(function (photo) { return (_jsx(ImageCard, { photo: photo, onClick: function () { return !isDeleteMode && setSelected(photo); }, onToggleLike: toggleLike, isDeleteMode: isDeleteMode, isSelected: selectedIds.includes(photo.id), onSelectToggle: toggleSelectPhoto }, photo.id)); }) })), _jsx("div", { ref: loaderRef, className: "h-12" }), loading && (_jsx("p", { className: "mt-4 animate-pulse text-center text-gray-500", children: "\u0110ang t\u1EA3i th\u00EAm \u1EA3nh..." })), !hasMore && !loading && photos.length > 0 && (_jsx("p", { className: "mt-4 text-center text-gray-400", children: "\u0110\u00E3 t\u1EA3i h\u1EBFt \u1EA3nh \uD83C\uDF89" })), _jsx(PhotoDialog, { photo: selected, photos: filteredPhotos, onSelectPhoto: function (nextPhoto) { return setSelected(nextPhoto); }, onClose: function () { return setSelected(null); } }), _jsx(Dialog, { open: showConfirm, onClose: function () { return setShowConfirm(false); }, children: _jsx("div", { className: "fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4", children: _jsxs(Dialog.Panel, { className: "w-full max-w-sm rounded-xl bg-white p-6 shadow-lg", children: [_jsx("h3", { className: "mb-3 text-lg font-semibold text-gray-800", children: "Confirm Delete" }), _jsxs("p", { className: "mb-4 text-gray-600", children: ["Are you sure you want to delete ", selectedIds.length, " photo(s)?"] }), _jsxs("div", { className: "flex justify-end gap-3", children: [_jsx("button", { onClick: function () { return setShowConfirm(false); }, className: "rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100", children: "Cancel" }), _jsx("button", { onClick: handleConfirmDelete, className: "rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700", children: "Delete" })] })] }) }) })] }));
};
export default Home;
