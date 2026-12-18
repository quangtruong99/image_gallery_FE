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
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageCard from "../components/ImageGrid";
import PhotoDialog from "../components/PhotoDialog";
import axios from "axios";
import { formatDate } from "../utils/format";
import { API_URL } from "@/config/api";
var PHOTOS_PER_PAGE = 8;
var Album = function () {
    var id = useParams().id;
    // ✅ lọc theo albumId
    var _a = useState([]), photos = _a[0], setPhotos = _a[1];
    var _b = useState(1), page = _b[0], setPage = _b[1];
    var _c = useState(null), selectedPhoto = _c[0], setSelectedPhoto = _c[1];
    var _d = useState({}), likedMap = _d[0], setLikedMap = _d[1];
    var _e = useState(true), hasMore = _e[0], setHasMore = _e[1];
    var _f = useState(false), loading = _f[0], setLoading = _f[1];
    var totalPages = Math.ceil(photos.length / PHOTOS_PER_PAGE);
    var paginatedPhotos = photos
        .slice((page - 1) * PHOTOS_PER_PAGE, page * PHOTOS_PER_PAGE)
        .map(function (photo) {
        var _a;
        return (__assign(__assign({}, photo), { liked: (_a = likedMap[photo.id]) !== null && _a !== void 0 ? _a : photo.liked }));
    });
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
                    return [4 /*yield*/, axios.get("".concat(API_URL, "/api/photos?albumId=").concat(id), {
                            params: { page: page, limit: 12 },
                        })];
                case 2:
                    res = _a.sent();
                    converted_1 = res.data.photos.map(function (item) { return (__assign(__assign({}, item), { id: item._id, createdAt: formatDate(item.createdAt) })); });
                    setPhotos(function (prev) {
                        var merged = __spreadArray(__spreadArray([], prev, true), converted_1, true);
                        var unique = merged.filter(function (photo, index, self) { return index === self.findIndex(function (p) { return p.id === photo.id; }); });
                        return unique;
                    });
                    setHasMore(res.data.hasMore);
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
    }); }, [id, page, hasMore, loading]);
    // Gọi khi mới vào hoặc đổi trang
    useEffect(function () {
        fetchPhotos();
    }, [page]);
    // Reset khi đổi sang album khác
    useEffect(function () {
        setPhotos([]);
        setPage(1);
        setHasMore(true);
        setSelectedPhoto(null);
    }, [id]);
    // ✅ Toggle like
    var toggleLike = function (photoId) {
        setLikedMap(function (prev) {
            var _a;
            return (__assign(__assign({}, prev), (_a = {}, _a[photoId] = !prev[photoId], _a)));
        });
    };
    // Lấy bản photo mới nhất (kèm trạng thái liked) cho popup
    var activeDialogPhoto = selectedPhoto
        ? paginatedPhotos.find(function (p) { return p.id === selectedPhoto.id; }) ||
            photos.find(function (p) { return p.id === selectedPhoto.id; }) ||
            selectedPhoto
        : null;
    return (_jsxs("div", { className: "relative", children: [_jsxs("div", { className: "mb-6 flex items-center justify-between", children: [_jsxs("h2", { className: "font-serif text-2xl font-semibold text-[#2D2A26]", children: ["Album: ", id === "1" ? "Nature" : "Portraits"] }), _jsx(Link, { to: "/albums", className: "text-sm font-medium text-[#C67D52] hover:text-[#A8643D] hover:underline", children: "\u2190 Back to Albums" })] }), paginatedPhotos.length === 0 ? (_jsxs("div", { className: "flex flex-col items-center justify-center rounded-2xl border border-[#EAE5DE] bg-white py-16 text-center", children: [_jsx("p", { className: "font-serif text-base text-[#2D2A26]", children: "No photos in this album yet." }), _jsx("p", { className: "mt-1 text-sm text-[#7A7267]", children: "Ch\u01B0a c\u00F3 \u1EA3nh ho\u1EB7c video n\u00E0o trong album n\u00E0y." })] })) : (_jsx("div", { className: "columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4", children: paginatedPhotos.map(function (photo) { return (_jsx(ImageCard, { photo: photo, onClick: function () { return setSelectedPhoto(photo); }, onToggleLike: toggleLike }, photo.id)); }) })), totalPages > 1 && (_jsxs("div", { className: "mt-8 flex items-center justify-center gap-3", children: [_jsx("button", { disabled: page === 1, onClick: function () {
                            setSelectedPhoto(null);
                            setPage(function (p) { return p - 1; });
                        }, className: "rounded-lg border px-3 py-1.5 text-sm transition ".concat(page === 1
                            ? "cursor-not-allowed border-[#EAE5DE] text-[#7A7267]/50"
                            : "border-[#EAE5DE] bg-white text-[#2D2A26] hover:bg-[#FAF9F6]"), children: "Prev" }), _jsxs("span", { className: "text-sm text-[#7A7267]", children: ["Page ", page, " / ", totalPages] }), _jsx("button", { disabled: page === totalPages, onClick: function () {
                            setSelectedPhoto(null);
                            setPage(function (p) { return p + 1; });
                        }, className: "rounded-lg border px-3 py-1.5 text-sm transition ".concat(page === totalPages
                            ? "cursor-not-allowed border-[#EAE5DE] text-[#7A7267]/50"
                            : "border-[#EAE5DE] bg-white text-[#2D2A26] hover:bg-[#FAF9F6]"), children: "Next" })] })), _jsx(PhotoDialog, { photo: activeDialogPhoto, photos: paginatedPhotos, onSelectPhoto: function (nextPhoto) { return setSelectedPhoto(nextPhoto); }, onClose: function () { return setSelectedPhoto(null); } })] }));
};
export default Album;
