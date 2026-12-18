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
import { useDropzone } from "react-dropzone";
import { useState, useEffect } from "react";
import axios from "axios";
import { albumService } from "@/services/albumService";
import { API_URL } from "@/config/api";
var BATCH_SIZE = 3; // Mỗi lần gửi tối đa 3 ảnh lên /upload/multiple
// Nén & resize ảnh ở client trước khi upload
function compressImage(file_1) {
    return __awaiter(this, arguments, void 0, function (file, maxWidth, quality) {
        var bitmap, scale, width, height, canvas_1, ctx, blob, baseName, _a;
        if (maxWidth === void 0) { maxWidth = 1920; }
        if (quality === void 0) { quality = 0.82; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!file.type.startsWith("image/") || file.type === "image/gif") {
                        return [2 /*return*/, file];
                    }
                    bitmap = null;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, 5, 6]);
                    return [4 /*yield*/, createImageBitmap(file)];
                case 2:
                    bitmap = _b.sent();
                    scale = Math.min(1, maxWidth / bitmap.width);
                    width = Math.max(1, Math.round(bitmap.width * scale));
                    height = Math.max(1, Math.round(bitmap.height * scale));
                    canvas_1 = document.createElement("canvas");
                    canvas_1.width = width;
                    canvas_1.height = height;
                    ctx = canvas_1.getContext("2d");
                    if (!ctx)
                        return [2 /*return*/, file];
                    ctx.drawImage(bitmap, 0, 0, width, height);
                    return [4 /*yield*/, new Promise(function (resolve) {
                            return canvas_1.toBlob(resolve, "image/webp", quality);
                        })];
                case 3:
                    blob = _b.sent();
                    if (!blob || blob.size >= file.size)
                        return [2 /*return*/, file];
                    baseName = file.name.replace(/\.[^.]+$/, "");
                    return [2 /*return*/, new File([blob], "".concat(baseName, ".webp"), { type: "image/webp" })];
                case 4:
                    _a = _b.sent();
                    return [2 /*return*/, file];
                case 5:
                    bitmap === null || bitmap === void 0 ? void 0 : bitmap.close();
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}
var UploadForm = function () {
    var _a = useState([]), files = _a[0], setFiles = _a[1];
    var _b = useState(""), preview = _b[0], setPreview = _b[1];
    var _c = useState(""), title = _c[0], setTitle = _c[1];
    var _d = useState(""), description = _d[0], setDescription = _d[1];
    var _e = useState([]), tags = _e[0], setTags = _e[1];
    var _f = useState(""), tagInput = _f[0], setTagInput = _f[1];
    var _g = useState(false), loading = _g[0], setLoading = _g[1];
    var _h = useState(""), statusText = _h[0], setStatusText = _h[1];
    var _j = useState(0), progress = _j[0], setProgress = _j[1];
    var _k = useState(null), popup = _k[0], setPopup = _k[1];
    var _l = useState([]), albums = _l[0], setAlbums = _l[1];
    var _m = useState(""), selectedAlbum = _m[0], setSelectedAlbum = _m[1];
    // Giải phóng preview URL cũ để tránh rò rỉ RAM
    useEffect(function () {
        return function () {
            if (preview)
                URL.revokeObjectURL(preview);
        };
    }, [preview]);
    // 🧩 Dropzone config
    var _o = useDropzone({
        accept: { "image/*": [] },
        multiple: true,
        onDrop: function (acceptedFiles) {
            setFiles(acceptedFiles);
            if (preview)
                URL.revokeObjectURL(preview);
            if (acceptedFiles.length > 0) {
                setPreview(URL.createObjectURL(acceptedFiles[0]));
            }
        },
    }), getRootProps = _o.getRootProps, getInputProps = _o.getInputProps;
    // 🧱 Fetch album list
    useEffect(function () {
        var fetchAlbums = function () { return __awaiter(void 0, void 0, void 0, function () {
            var res, err_1;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, albumService.getAll()];
                    case 1:
                        res = _b.sent();
                        setAlbums(((_a = res.albums) !== null && _a !== void 0 ? _a : []).map(function (album) {
                            var _a;
                            return (__assign(__assign({}, album), { type: (_a = album.type) !== null && _a !== void 0 ? _a : "General" }));
                        }));
                        return [3 /*break*/, 3];
                    case 2:
                        err_1 = _b.sent();
                        console.error("Failed to fetch albums:", err_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        fetchAlbums();
    }, []);
    // ➕ Add tag
    var handleAddTag = function (e) {
        if (e.key === "Enter" && tagInput.trim() !== "") {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags(__spreadArray(__spreadArray([], tags, true), [tagInput.trim()], false));
            }
            setTagInput("");
        }
    };
    var removeTag = function (tag) {
        setTags(tags.filter(function (t) { return t !== tag; }));
    };
    // 🚀 Upload multiple images (nén + chia batch)
    var handleUpload = function () { return __awaiter(void 0, void 0, void 0, function () {
        var compressedFiles, batches, i, uploadedCount, failedBatches, _loop_1, i, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (files.length === 0)
                        return [2 /*return*/];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 7, 8, 9]);
                    setLoading(true);
                    setProgress(0);
                    // Bước 1: Nén toàn bộ ảnh song song
                    setStatusText("\u0110ang n\u00E9n ".concat(files.length, " \u1EA3nh..."));
                    return [4 /*yield*/, Promise.all(files.map(function (file) { return compressImage(file); }))];
                case 2:
                    compressedFiles = _a.sent();
                    batches = [];
                    for (i = 0; i < compressedFiles.length; i += BATCH_SIZE) {
                        batches.push(compressedFiles.slice(i, i + BATCH_SIZE));
                    }
                    uploadedCount = 0;
                    failedBatches = 0;
                    _loop_1 = function (i) {
                        var batch, formData, err_2;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    batch = batches[i];
                                    setStatusText("\u0110ang t\u1EA3i l\u00EAn batch ".concat(i + 1, "/").concat(batches.length, " (").concat(uploadedCount, "/").concat(compressedFiles.length, " \u1EA3nh)..."));
                                    formData = new FormData();
                                    batch.forEach(function (file) { return formData.append("images", file); });
                                    formData.append("title", title || "");
                                    formData.append("description", description || "");
                                    tags.forEach(function (t) { return formData.append("tags", t); });
                                    if (selectedAlbum) {
                                        formData.append("albumId", selectedAlbum);
                                    }
                                    _b.label = 1;
                                case 1:
                                    _b.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, axios.post("".concat(API_URL, "/api/photos/upload/multiple"), formData, {
                                            headers: { "Content-Type": "multipart/form-data" },
                                            timeout: 60000,
                                        })];
                                case 2:
                                    _b.sent();
                                    uploadedCount += batch.length;
                                    return [3 /*break*/, 4];
                                case 3:
                                    err_2 = _b.sent();
                                    failedBatches++;
                                    console.error("Batch ".concat(i + 1, " failed:"), err_2);
                                    return [3 /*break*/, 4];
                                case 4:
                                    setProgress(Math.round(((i + 1) / batches.length) * 100));
                                    return [2 /*return*/];
                            }
                        });
                    };
                    i = 0;
                    _a.label = 3;
                case 3:
                    if (!(i < batches.length)) return [3 /*break*/, 6];
                    return [5 /*yield**/, _loop_1(i)];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5:
                    i++;
                    return [3 /*break*/, 3];
                case 6:
                    if (failedBatches === 0) {
                        setPopup({
                            message: "\uD83C\uDF89 Upload th\u00E0nh c\u00F4ng ".concat(uploadedCount, " \u1EA3nh!"),
                            success: true,
                        });
                        setFiles([]);
                        setTitle("");
                        setDescription("");
                        setTags([]);
                        setPreview("");
                        setSelectedAlbum("");
                    }
                    else if (uploadedCount > 0) {
                        setPopup({
                            message: "\u26A0\uFE0F \u0110\u00E3 t\u1EA3i ".concat(uploadedCount, "/").concat(compressedFiles.length, " \u1EA3nh (").concat(failedBatches, " nh\u00F3m b\u1ECB l\u1ED7i)."),
                            success: false,
                        });
                    }
                    else {
                        setPopup({
                            message: "❌ Upload thất bại, vui lòng thử lại!",
                            success: false,
                        });
                    }
                    return [3 /*break*/, 9];
                case 7:
                    error_1 = _a.sent();
                    console.error(error_1);
                    setPopup({
                        message: "❌ Upload thất bại, vui lòng thử lại!",
                        success: false,
                    });
                    return [3 /*break*/, 9];
                case 8:
                    setLoading(false);
                    setStatusText("");
                    setProgress(0);
                    return [7 /*endfinally*/];
                case 9: return [2 /*return*/];
            }
        });
    }); };
    return (_jsxs("div", { className: "relative mx-auto mt-10 max-w-lg rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl", children: [_jsx("h2", { className: "mb-6 text-center text-2xl font-semibold text-gray-800", children: "\uD83D\uDCE4 Upload New Photos" }), _jsxs("div", __assign({}, getRootProps(), { className: "cursor-pointer rounded-xl border-2 border-dashed border-gray-400 p-6 text-center hover:bg-gray-50", children: [_jsx("input", __assign({}, getInputProps())), preview ? (_jsx("img", { src: preview, alt: "Preview", className: "mx-auto max-h-60 rounded-lg shadow" })) : (_jsx("p", { className: "text-gray-500", children: "Drag & drop image(s), or click to select" })), files.length > 1 && (_jsxs("p", { className: "mt-2 text-sm text-gray-500", children: ["+ ", files.length - 1, " \u1EA3nh kh\u00E1c \u0111\u00E3 \u0111\u01B0\u1EE3c ch\u1ECDn"] }))] })), _jsx("input", { type: "text", placeholder: "Photo title", className: "mt-5 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200", value: title, onChange: function (e) { return setTitle(e.target.value); } }), _jsx("textarea", { placeholder: "Photo description...", className: "mt-4 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200", rows: 3, value: description, onChange: function (e) { return setDescription(e.target.value); } }), _jsxs("div", { className: "mt-4", children: [_jsx("label", { className: "mb-1 block text-sm text-gray-600", children: "Album (optional)" }), _jsxs("select", { value: selectedAlbum, onChange: function (e) { return setSelectedAlbum(e.target.value); }, className: "w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200", children: [_jsx("option", { value: "", children: "-- None --" }), albums.map(function (album) { return (_jsx("option", { value: album._id, children: album.name }, album._id)); })] })] }), _jsxs("div", { className: "mt-4", children: [_jsx("div", { className: "mb-2 flex flex-wrap gap-2", children: tags.map(function (tag) { return (_jsxs("span", { className: "flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600", children: ["#", tag, _jsx("button", { onClick: function () { return removeTag(tag); }, className: "font-bold text-blue-500 hover:text-red-500", children: "\u00D7" })] }, tag)); }) }), _jsx("input", { type: "text", placeholder: "Add tags (press Enter)", className: "w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200", value: tagInput, onChange: function (e) { return setTagInput(e.target.value); }, onKeyDown: handleAddTag })] }), _jsx("button", { onClick: handleUpload, className: "mt-6 w-full rounded-lg py-3 font-semibold text-white transition ".concat(loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"), disabled: files.length === 0 || loading, children: loading ? "Đang tải lên..." : "Upload ".concat(files.length || "", " \u1EA3nh") }), loading && (_jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/80 px-6 backdrop-blur-sm", children: [_jsx("div", { className: "h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" }), _jsx("p", { className: "mt-3 text-sm font-medium text-gray-700", children: statusText }), _jsx("div", { className: "mt-2 h-2 w-full max-w-xs overflow-hidden rounded-full bg-gray-200", children: _jsx("div", { className: "h-full bg-blue-500 transition-all duration-300", style: { width: "".concat(progress, "%") } }) }), _jsxs("p", { className: "mt-1 text-xs text-gray-500", children: [progress, "%"] })] })), popup && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm", onClick: function () { return setPopup(null); }, children: _jsxs("div", { className: "w-[90%] max-w-md transform rounded-2xl bg-white px-8 py-6 text-center shadow-2xl transition-all", onClick: function (e) { return e.stopPropagation(); }, children: [_jsx("div", { className: "mb-3 flex justify-center", children: popup.success ? (_jsx("svg", { className: "h-14 w-14 text-green-500", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" }) })) : (_jsx("svg", { className: "h-14 w-14 text-red-500", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" }) })) }), _jsx("p", { className: "text-xl font-semibold ".concat(popup.success ? "text-green-600" : "text-red-600"), children: popup.message }), _jsx("button", { className: "mt-5 rounded-lg bg-gray-100 px-5 py-2 text-gray-700 transition hover:bg-gray-200", onClick: function () { return setPopup(null); }, children: "\u0110\u00F3ng" })] }) }))] }));
};
export default UploadForm;
