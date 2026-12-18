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
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useMemo } from "react";
import { RotateCcw } from "lucide-react";
import ImageCard from "../components/ImageGrid";
import { useSearch } from "../context/SearchContext";
import axios from "axios";
import { formatDate } from "../utils/format";
import PhotoDialog from "./PhotoDialog";
import { API_URL } from "@/config/api";
var Favorites = function () {
    var _a = useSearch(), keyword = _a.keyword, setKeyword = _a.setKeyword;
    var _b = useState([]), favorites = _b[0], setFavorites = _b[1];
    var _c = useState(null), selectedPhoto = _c[0], setSelectedPhoto = _c[1];
    var _d = useState(""), dateFilter = _d[0], setDateFilter = _d[1];
    var _e = useState(""), appliedDate = _e[0], setAppliedDate = _e[1];
    var _f = useState(true), loading = _f[0], setLoading = _f[1];
    useEffect(function () {
        var fetchPhotos = function () { return __awaiter(void 0, void 0, void 0, function () {
            var res, converted, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        setLoading(true);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, axios.get("".concat(API_URL, "/api/photos?like=true"))];
                    case 2:
                        res = _a.sent();
                        converted = (res.data.photos || []).map(function (item) { return (__assign(__assign({}, item), { id: item._id, createdAt: formatDate(item.createdAt) })); });
                        setFavorites(converted);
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
        }); };
        fetchPhotos();
    }, []);
    var handleSearch = function () {
        setAppliedDate(dateFilter);
    };
    var handleResetFilters = function () {
        setKeyword("");
        setDateFilter("");
        setAppliedDate("");
    };
    var handleToggleLike = function (id) { return __awaiter(void 0, void 0, void 0, function () {
        var res_1, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, axios.patch("".concat(API_URL, "/api/photos/").concat(id, "/like"))];
                case 1:
                    res_1 = _a.sent();
                    setFavorites(function (prev) {
                        var currentIndex = prev.findIndex(function (p) { return p.id === id; });
                        var nextList = prev.filter(function (p) { return res_1.data.liked || p.id !== id; });
                        if (!res_1.data.liked && (selectedPhoto === null || selectedPhoto === void 0 ? void 0 : selectedPhoto.id) === id) {
                            if (nextList.length === 0) {
                                setSelectedPhoto(null);
                            }
                            else {
                                var nextIndex = Math.min(currentIndex, nextList.length - 1);
                                setSelectedPhoto(nextList[nextIndex]);
                            }
                        }
                        return nextList;
                    });
                    return [3 /*break*/, 3];
                case 2:
                    err_2 = _a.sent();
                    console.error("Failed to toggle like:", err_2);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var filteredFavorites = useMemo(function () {
        var q = keyword.trim().toLowerCase();
        return favorites.filter(function (p) {
            var _a, _b, _c, _d, _e;
            var matchesKeyword = !q ||
                ((_a = p.title) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(q)) ||
                ((_b = p.description) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(q)) ||
                ((_c = p.caption) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(q));
            var matchesDate = !appliedDate ||
                ((_d = p.createdAt) === null || _d === void 0 ? void 0 : _d.includes(appliedDate)) ||
                ((_e = p.date) === null || _e === void 0 ? void 0 : _e.includes(appliedDate));
            return matchesKeyword && matchesDate;
        });
    }, [favorites, keyword, appliedDate]);
    var activeDialogPhoto = selectedPhoto
        ? filteredFavorites.find(function (p) { return p.id === selectedPhoto.id; }) ||
            favorites.find(function (p) { return p.id === selectedPhoto.id; }) ||
            selectedPhoto
        : null;
    var hasActiveFilter = Boolean(keyword.trim() || appliedDate);
    return (_jsxs("div", { className: "mx-auto max-w-7xl px-4 py-6 sm:px-6", children: [_jsxs("div", { className: "mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center", children: [_jsxs("div", { children: [_jsx("h1", { className: "font-serif text-2xl font-semibold text-[#262421]", children: "Favorite Photos" }), _jsx("p", { className: "text-xs text-[#8A847C]", children: "Nh\u1EEFng kho\u1EA3nh kh\u1EAFc \u0111\u01B0\u1EE3c y\u00EAu th\u00EDch nh\u1EA5t c\u1EE7a gia \u0111\u00ECnh" })] }), _jsx("div", { className: "flex flex-wrap items-center gap-2.5", children: hasActiveFilter && (_jsxs("button", { type: "button", onClick: handleResetFilters, className: "inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm text-[#7A756E] transition hover:bg-[#FAF9F6] hover:text-[#262421]", children: [_jsx(RotateCcw, { size: 14 }), _jsx("span", { children: "Reset" })] })) })] }), loading ? (_jsx("div", { className: "rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center text-sm text-[#8A847C]", children: "\u0110ang t\u1EA3i danh s\u00E1ch y\u00EAu th\u00EDch..." })) : filteredFavorites.length === 0 ? (_jsxs("div", { className: "flex flex-col items-center justify-center rounded-2xl border border-[#ECE7E0] bg-white py-16 text-center", children: [_jsx("p", { className: "font-serif text-base text-[#262421]", children: hasActiveFilter
                            ? "Không tìm thấy ảnh yêu thích phù hợp."
                            : "No favorite photos yet." }), _jsx("p", { className: "mt-1 text-sm text-[#8A847C]", children: hasActiveFilter
                            ? "Thử đổi từ khóa trên thanh tìm kiếm hoặc bấm Reset nhé."
                            : "Bấm biểu tượng trái tim trên ảnh hoặc video để lưu vào đây nhé." })] })) : (_jsx("div", { className: "columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4", children: filteredFavorites.map(function (photo) { return (_jsx(ImageCard, { photo: __assign(__assign({}, photo), { liked: true }), onClick: function () { return setSelectedPhoto(photo); }, onToggleLike: handleToggleLike }, photo.id)); }) })), _jsx(PhotoDialog, { photo: activeDialogPhoto, photos: filteredFavorites, onSelectPhoto: function (nextPhoto) { return setSelectedPhoto(nextPhoto); }, onClose: function () { return setSelectedPhoto(null); } })] }));
};
export default Favorites;
