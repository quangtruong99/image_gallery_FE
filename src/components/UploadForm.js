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
var UploadForm = function () {
    var _a = useState([]), files = _a[0], setFiles = _a[1];
    var _b = useState(""), preview = _b[0], setPreview = _b[1];
    var _c = useState(""), title = _c[0], setTitle = _c[1];
    var _d = useState(""), description = _d[0], setDescription = _d[1];
    var _e = useState([]), tags = _e[0], setTags = _e[1];
    var _f = useState(""), tagInput = _f[0], setTagInput = _f[1];
    var _g = useState(false), loading = _g[0], setLoading = _g[1];
    var _h = useState(null), popup = _h[0], setPopup = _h[1];
    var _j = useState([]), albums = _j[0], setAlbums = _j[1];
    var _k = useState(""), selectedAlbum = _k[0], setSelectedAlbum = _k[1];
    // 🧩 Dropzone config
    var _l = useDropzone({
        accept: { "image/*": [] },
        multiple: true, // ✅ cho phép nhiều ảnh
        onDrop: function (acceptedFiles) {
            setFiles(acceptedFiles);
            if (acceptedFiles.length > 0) {
                setPreview(URL.createObjectURL(acceptedFiles[0])); // ✅ chỉ preview ảnh đầu tiên
            }
        },
    }), getRootProps = _l.getRootProps, getInputProps = _l.getInputProps;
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
    // 🚀 Upload multiple images
    var handleUpload = function () { return __awaiter(void 0, void 0, void 0, function () {
        var formData, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (files.length === 0)
                        return [2 /*return*/];
                    formData = new FormData();
                    // ✅ append nhiều file
                    files.forEach(function (file) { return formData.append("images", file); });
                    // ✅ append metadata
                    formData.append("title", title || "");
                    formData.append("description", description || "");
                    // append tags (mảng)
                    tags.forEach(function (t) { return formData.append("tags", t); });
                    if (selectedAlbum) {
                        formData.append("albumId", selectedAlbum);
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    setLoading(true);
                    // ✅ Endpoint phải khớp với backend của bạn
                    return [4 /*yield*/, axios.post("".concat(API_URL, "/api/photos/upload/multiple"), formData, {
                            headers: { "Content-Type": "multipart/form-data" },
                        })];
                case 2:
                    // ✅ Endpoint phải khớp với backend của bạn
                    _a.sent();
                    setPopup({ message: "🎉 Upload thành công!", success: true });
                    // ✅ Reset form
                    setFiles([]);
                    setTitle("");
                    setDescription("");
                    setTags([]);
                    setPreview("");
                    setSelectedAlbum("");
                    return [3 /*break*/, 5];
                case 3:
                    error_1 = _a.sent();
                    console.error(error_1);
                    setPopup({ message: "❌ Upload thất bại, vui lòng thử lại!", success: false });
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    return (_jsxs("div", { className: "relative mx-auto mt-10 max-w-lg rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl", children: [_jsx("h2", { className: "mb-6 text-center text-2xl font-semibold text-gray-800", children: "\uD83D\uDCE4 Upload New Photos" }), _jsxs("div", __assign({}, getRootProps(), { className: "cursor-pointer rounded-xl border-2 border-dashed border-gray-400 p-6 text-center hover:bg-gray-50", children: [_jsx("input", __assign({}, getInputProps())), preview ? (_jsx("img", { src: preview, alt: "Preview", className: "mx-auto max-h-60 rounded-lg shadow" })) : (_jsx("p", { className: "text-gray-500", children: "Drag & drop image(s), or click to select" })), files.length > 1 && (_jsxs("p", { className: "mt-2 text-sm text-gray-500", children: ["+ ", files.length - 1, " \u1EA3nh kh\u00E1c \u0111\u00E3 \u0111\u01B0\u1EE3c ch\u1ECDn"] }))] })), _jsx("input", { type: "text", placeholder: "Photo title", className: "mt-5 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200", value: title, onChange: function (e) { return setTitle(e.target.value); } }), _jsx("textarea", { placeholder: "Photo description...", className: "mt-4 w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:ring focus:ring-blue-200", rows: 3, value: description, onChange: function (e) { return setDescription(e.target.value); } }), _jsxs("div", { className: "mt-4", children: [_jsx("label", { className: "mb-1 block text-sm text-gray-600", children: "Album (optional)" }), _jsxs("select", { value: selectedAlbum, onChange: function (e) { return setSelectedAlbum(e.target.value); }, className: "w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200", children: [_jsx("option", { value: "", children: "-- None --" }), albums.map(function (album) { return (_jsx("option", { value: album._id, children: album.name }, album._id)); })] })] }), _jsxs("div", { className: "mt-4", children: [_jsx("div", { className: "mb-2 flex flex-wrap gap-2", children: tags.map(function (tag) { return (_jsxs("span", { className: "flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600", children: ["#", tag, _jsx("button", { onClick: function () { return removeTag(tag); }, className: "font-bold text-blue-500 hover:text-red-500", children: "\u00D7" })] }, tag)); }) }), _jsx("input", { type: "text", placeholder: "Add tags (press Enter)", className: "w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200", value: tagInput, onChange: function (e) { return setTagInput(e.target.value); }, onKeyDown: handleAddTag })] }), _jsx("button", { onClick: handleUpload, className: "mt-6 w-full rounded-lg py-3 font-semibold text-white transition ".concat(loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"), disabled: files.length === 0 || loading, children: loading ? "Đang tải lên..." : "Upload ".concat(files.length || "", " \u1EA3nh") }), loading && (_jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm", children: _jsx("div", { className: "h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" }) })), popup && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm", onClick: function () { return setPopup(null); }, children: _jsxs("div", { className: "w-[90%] max-w-md transform rounded-2xl bg-white px-8 py-6 text-center shadow-2xl transition-all", onClick: function (e) { return e.stopPropagation(); }, children: [_jsx("div", { className: "mb-3 flex justify-center", children: popup.success ? (_jsx("svg", { className: "h-14 w-14 text-green-500", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 13l4 4L19 7" }) })) : (_jsx("svg", { className: "h-14 w-14 text-red-500", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18L18 6M6 6l12 12" }) })) }), _jsx("p", { className: "text-xl font-semibold ".concat(popup.success ? "text-green-600" : "text-red-600"), children: popup.message }), _jsx("button", { className: "mt-5 rounded-lg bg-gray-100 px-5 py-2 text-gray-700 transition hover:bg-gray-200", onClick: function () { return setPopup(null); }, children: "\u0110\u00F3ng" })] }) }))] }));
};
export default UploadForm;
