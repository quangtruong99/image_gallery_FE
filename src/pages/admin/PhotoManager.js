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
import { useEffect, useState } from "react";
import PhotoTable from "@/components/admin/PhotoTable";
import PhotoEditModal from "@/components/admin/PhotoEditModal";
import { photoService } from "@/services/photoService";
import { Dialog } from "@headlessui/react";
var PhotoManager = function () {
    var _a = useState([]), photos = _a[0], setPhotos = _a[1];
    var _b = useState(""), search = _b[0], setSearch = _b[1];
    var _c = useState(1), page = _c[0], setPage = _c[1];
    var limit = useState(10)[0];
    var _d = useState(0), total = _d[0], setTotal = _d[1];
    var _e = useState(false), loading = _e[0], setLoading = _e[1];
    var _f = useState(null), editingPhoto = _f[0], setEditingPhoto = _f[1];
    var _g = useState(false), showConfirm = _g[0], setShowConfirm = _g[1];
    var _h = useState(""), selectedId = _h[0], setSelectedId = _h[1];
    var totalPages = Math.ceil(total / limit);
    var fetchPhotos = function () { return __awaiter(void 0, void 0, void 0, function () {
        var res;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    setLoading(true);
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, photoService.getAll({ search: search, page: page, limit: limit })];
                case 2:
                    res = _d.sent();
                    setPhotos((_b = (_a = res.photos) !== null && _a !== void 0 ? _a : res.data) !== null && _b !== void 0 ? _b : []);
                    setTotal((_c = res.total) !== null && _c !== void 0 ? _c : 0);
                    return [3 /*break*/, 4];
                case 3:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    useEffect(function () {
        fetchPhotos();
    }, [search, page]);
    var handleDelete = function (id) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            if (id) {
                setSelectedId(id);
                setShowConfirm(true);
            }
            return [2 /*return*/];
        });
    }); };
    var handleConfirmDelete = function () { return __awaiter(void 0, void 0, void 0, function () {
        var err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, photoService.deletePhoto(selectedId)];
                case 1:
                    _a.sent();
                    fetchPhotos();
                    setShowConfirm(false);
                    return [3 /*break*/, 3];
                case 2:
                    err_1 = _a.sent();
                    console.error("Failed to delete photos:", err_1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    var handleEdit = function (photo) {
        setEditingPhoto(photo);
    };
    var handleSave = function (data) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!editingPhoto)
                        return [2 /*return*/];
                    return [4 /*yield*/, photoService.updatePhoto(editingPhoto.id, data)];
                case 1:
                    _a.sent();
                    setEditingPhoto(null);
                    fetchPhotos();
                    return [2 /*return*/];
            }
        });
    }); };
    return (_jsxs("div", { children: [_jsxs("div", { className: "mb-6 flex items-center justify-between", children: [_jsx("h1", { className: "text-2xl font-semibold text-gray-800", children: "\uD83D\uDCF7 Photos Management" }), _jsx("input", { type: "text", placeholder: "Search photos...", value: search, onChange: function (e) {
                            setSearch(e.target.value);
                            setPage(1);
                        }, className: "rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" })] }), loading ? (_jsx("p", { children: "Loading..." })) : photos.length === 0 ? (_jsx("p", { className: "text-gray-500", children: "No photos found." })) : (_jsx(PhotoTable, { photos: photos, onEdit: handleEdit, onDelete: handleDelete })), totalPages > 1 && (_jsxs("div", { className: "mt-6 flex justify-center gap-3", children: [_jsx("button", { disabled: page === 1, onClick: function () { return setPage(function (p) { return p - 1; }); }, className: "rounded-lg border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400", children: "Prev" }), _jsxs("span", { className: "text-sm text-gray-600", children: ["Page ", page, " / ", totalPages] }), _jsx("button", { disabled: page === totalPages, onClick: function () { return setPage(function (p) { return p + 1; }); }, className: "rounded-lg border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400", children: "Next" })] })), editingPhoto && (_jsx(PhotoEditModal, { photo: editingPhoto, onClose: function () { return setEditingPhoto(null); }, onSave: handleSave })), _jsx(Dialog, { open: showConfirm, onClose: function () { return setShowConfirm(false); }, children: _jsx("div", { className: "fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4", children: _jsxs(Dialog.Panel, { className: "w-full max-w-sm rounded-xl bg-white p-6 shadow-lg", children: [_jsx("h3", { className: "mb-3 text-lg font-semibold text-gray-800", children: "Confirm Delete" }), _jsx("p", { className: "mb-4 text-gray-600", children: "Are you sure you want to delete this photo?" }), _jsxs("div", { className: "flex justify-end gap-3", children: [_jsx("button", { onClick: function () { return setShowConfirm(false); }, className: "rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100", children: "Cancel" }), _jsx("button", { onClick: handleConfirmDelete, className: "rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700", children: "Delete" })] })] }) }) })] }));
};
export default PhotoManager;
