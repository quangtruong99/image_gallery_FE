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
import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Calendar, Film, Image as ImageIcon, MapPin, Trash2, UploadCloud, Info, } from "lucide-react";
import { milestoneService } from "@/services/milestoneService";
function compressImageForMilestone(file_1) {
    return __awaiter(this, arguments, void 0, function (file, maxWidth, quality) {
        var bitmap, scale, width, height, canvas_1, ctx, blob, baseName, _a;
        if (maxWidth === void 0) { maxWidth = 1920; }
        if (quality === void 0) { quality = 0.82; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!file.type.startsWith("image/") || file.type === "image/gif")
                        return [2 /*return*/, file];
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
var todayKey = function () { return new Date().toISOString().slice(0, 10); };
var MilestoneUploadForm = function () {
    var _a = useState(todayKey), date = _a[0], setDate = _a[1];
    var _b = useState(null), existingMilestone = _b[0], setExistingMilestone = _b[1];
    var _c = useState(""), title = _c[0], setTitle = _c[1];
    var _d = useState(""), description = _d[0], setDescription = _d[1];
    var _e = useState(""), location = _e[0], setLocation = _e[1];
    var _f = useState([]), items = _f[0], setItems = _f[1];
    var _g = useState(false), submitting = _g[0], setSubmitting = _g[1];
    var _h = useState(0), progress = _h[0], setProgress = _h[1];
    var _j = useState(""), statusText = _j[0], setStatusText = _j[1];
    var _k = useState(null), feedback = _k[0], setFeedback = _k[1];
    var itemsRef = useRef([]);
    itemsRef.current = items;
    useEffect(function () {
        return function () {
            itemsRef.current.forEach(function (it) { return URL.revokeObjectURL(it.previewUrl); });
        };
    }, []);
    // Kiểm tra ngày đã có cột mốc chưa để báo cho người dùng
    useEffect(function () {
        var active = true;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
            return;
        milestoneService.getByDate(date).then(function (found) {
            if (!active)
                return;
            setExistingMilestone(found);
            if (found) {
                setTitle(function (prev) { return prev || found.title; });
                setDescription(function (prev) { return prev || found.description; });
                setLocation(function (prev) { return prev || found.location || ""; });
            }
        });
        return function () {
            active = false;
        };
    }, [date]);
    var _l = useDropzone({
        accept: { "image/*": [], "video/*": [] },
        multiple: true,
        onDrop: function (acceptedFiles) {
            var next = acceptedFiles.map(function (file) { return ({
                id: "".concat(file.name, "-").concat(file.size, "-").concat(crypto.randomUUID()),
                file: file,
                previewUrl: URL.createObjectURL(file),
                type: file.type.startsWith("video/") ? "video" : "image",
                caption: "",
            }); });
            setItems(function (prev) { return __spreadArray(__spreadArray([], prev, true), next, true); });
        },
    }), getRootProps = _l.getRootProps, getInputProps = _l.getInputProps, isDragActive = _l.isDragActive;
    var updateCaption = function (id, caption) {
        setItems(function (prev) { return prev.map(function (it) { return (it.id === id ? __assign(__assign({}, it), { caption: caption }) : it); }); });
    };
    var removeItem = function (id) {
        setItems(function (prev) {
            var target = prev.find(function (it) { return it.id === id; });
            if (target)
                URL.revokeObjectURL(target.previewUrl);
            return prev.filter(function (it) { return it.id !== id; });
        });
    };
    var handleSubmit = function (e) { return __awaiter(void 0, void 0, void 0, function () {
        var preparedFiles, _a, milestone, merged, err_1;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    e.preventDefault();
                    if (!date)
                        return [2 /*return*/];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, 5, 6]);
                    setSubmitting(true);
                    setFeedback(null);
                    setProgress(0);
                    setStatusText("Đang tối ưu ảnh trước khi tải lên...");
                    return [4 /*yield*/, Promise.all(items.map(function (it) { return __awaiter(void 0, void 0, void 0, function () {
                            var _a;
                            var _b;
                            return __generator(this, function (_c) {
                                switch (_c.label) {
                                    case 0:
                                        _b = {};
                                        if (!(it.type === "image")) return [3 /*break*/, 2];
                                        return [4 /*yield*/, compressImageForMilestone(it.file)];
                                    case 1:
                                        _a = _c.sent();
                                        return [3 /*break*/, 3];
                                    case 2:
                                        _a = it.file;
                                        _c.label = 3;
                                    case 3: return [2 /*return*/, (_b.file = _a,
                                            _b.caption = it.caption.trim(),
                                            _b)];
                                }
                            });
                        }); }))];
                case 2:
                    preparedFiles = _b.sent();
                    setStatusText("Đang lưu cột mốc...");
                    return [4 /*yield*/, milestoneService.upsert({
                            date: date,
                            title: title.trim() || "K\u1EF7 ni\u1EC7m ".concat(date),
                            description: description.trim(),
                            location: location.trim(),
                            files: preparedFiles,
                            onProgress: setProgress,
                        })];
                case 3:
                    _a = _b.sent(), milestone = _a.milestone, merged = _a.merged;
                    setExistingMilestone(milestone);
                    setFeedback({
                        ok: true,
                        text: merged
                            ? "\u0110\u00E3 g\u1ED9p th\u00EAm ".concat(preparedFiles.length, " m\u1EE5c v\u00E0o c\u1ED9t m\u1ED1c ng\u00E0y ").concat(date, ".")
                            : "\u0110\u00E3 t\u1EA1o c\u1ED9t m\u1ED1c m\u1EDBi cho ng\u00E0y ".concat(date, "."),
                    });
                    items.forEach(function (it) { return URL.revokeObjectURL(it.previewUrl); });
                    setItems([]);
                    setProgress(100);
                    return [3 /*break*/, 6];
                case 4:
                    err_1 = _b.sent();
                    console.error(err_1);
                    setFeedback({ ok: false, text: "Lưu cột mốc thất bại, vui lòng thử lại." });
                    return [3 /*break*/, 6];
                case 5:
                    setSubmitting(false);
                    setStatusText("");
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    }); };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "mx-auto max-w-2xl rounded-2xl border border-[#ECE7E0] bg-white p-6 shadow-sm sm:p-8", children: [_jsx("h2", { className: "font-serif text-2xl font-semibold text-[#262421]", children: "T\u1EA1o / C\u1EADp nh\u1EADt Milestone theo ng\u00E0y" }), _jsx("p", { className: "mt-1 text-sm text-[#7A756E]", children: "C\u00F9ng m\u1ED9t ng\u00E0y s\u1EBD t\u1EF1 \u0111\u1ED9ng g\u1ED9p chung v\u00E0o 1 c\u1ED9t m\u1ED1c. H\u1ED7 tr\u1EE3 c\u1EA3 \u1EA3nh v\u00E0 video." }), _jsxs("div", { className: "mt-5", children: [_jsxs("label", { className: "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#262421]", children: [_jsx(Calendar, { size: 15, className: "text-[#9A6B4C]" }), "Ng\u00E0y c\u1ED9t m\u1ED1c"] }), _jsx("input", { type: "date", value: date, onChange: function (e) { return setDate(e.target.value); }, required: true, className: "w-full rounded-lg border border-[#E6E1DA] bg-[#FAF9F7] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none" }), existingMilestone && (_jsxs("div", { className: "mt-2 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900", children: [_jsx(Info, { size: 14, className: "shrink-0 text-[#9A6B4C]" }), _jsxs("span", { children: ["Ng\u00E0y ", _jsx("strong", { children: date }), " \u0111\u00E3 c\u00F3 c\u1ED9t m\u1ED1c \u201C", existingMilestone.title, "\u201D (", existingMilestone.media.length, " m\u1EE5c). N\u1ED9i dung m\u1EDBi s\u1EBD \u0111\u01B0\u1EE3c g\u1ED9p v\u00E0o \u0111\u00E2y."] })] }))] }), _jsxs("div", { className: "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3", children: [_jsxs("div", { className: "sm:col-span-2", children: [_jsx("label", { className: "mb-1 block text-xs font-medium text-[#7A756E]", children: "Ti\u00EAu \u0111\u1EC1 c\u1ED9t m\u1ED1c" }), _jsx("input", { type: "text", value: title, onChange: function (e) { return setTitle(e.target.value); }, placeholder: "VD: Ch\u1EADp ch\u1EEFng b\u01B0\u1EDBc \u0111i \u0111\u1EA7u ti\u00EAn", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none" })] }), _jsxs("div", { children: [_jsxs("label", { className: "mb-1 flex items-center gap-1 text-xs font-medium text-[#7A756E]", children: [_jsx(MapPin, { size: 12 }), " \u0110\u1ECBa \u0111i\u1EC3m"] }), _jsx("input", { type: "text", value: location, onChange: function (e) { return setLocation(e.target.value); }, placeholder: "VD: C\u00F4ng vi\u00EAn", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none" })] })] }), _jsxs("div", { className: "mt-4", children: [_jsx("label", { className: "mb-1 block text-xs font-medium text-[#7A756E]", children: "M\u00F4 t\u1EA3 c\u1ED9t m\u1ED1c" }), _jsx("textarea", { rows: 3, value: description, onChange: function (e) { return setDescription(e.target.value); }, placeholder: "Ghi l\u1EA1i c\u00E2u chuy\u1EC7n ho\u1EB7c c\u1EA3m x\u00FAc c\u1EE7a ng\u00E0y h\u00F4m \u0111\u00F3...", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm focus:border-[#9A6B4C] focus:outline-none" })] }), _jsxs("div", __assign({}, getRootProps(), { className: "mt-5 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ".concat(isDragActive
                    ? "border-[#9A6B4C] bg-[#FAF9F7]"
                    : "border-[#D6CFC5] hover:border-[#9A6B4C] hover:bg-[#FAF9F7]"), children: [_jsx("input", __assign({}, getInputProps())), _jsx(UploadCloud, { className: "mx-auto mb-2 h-7 w-7 text-[#9A6B4C]" }), _jsx("p", { className: "text-sm font-medium text-[#262421]", children: "K\u00E9o th\u1EA3 \u1EA3nh ho\u1EB7c video v\u00E0o \u0111\u00E2y, ho\u1EB7c b\u1EA5m \u0111\u1EC3 ch\u1ECDn" }), _jsx("p", { className: "mt-1 text-xs text-[#7A756E]", children: "\u1EA2nh t\u1EF1 \u0111\u1ED9ng n\u00E9n WebP \u00B7 Video gi\u1EEF nguy\u00EAn \u0111\u1ECBnh d\u1EA1ng" })] })), items.length > 0 && (_jsx("div", { className: "mt-4 space-y-3", children: items.map(function (item) { return (_jsxs("div", { className: "flex flex-col gap-3 rounded-xl border border-[#ECE7E0] bg-[#FAF9F7] p-3 sm:flex-row sm:items-center", children: [_jsxs("div", { className: "relative h-20 w-full shrink-0 overflow-hidden rounded-lg bg-stone-900 sm:w-28", children: [item.type === "video" ? (_jsx("video", { src: item.previewUrl, className: "h-full w-full object-cover", muted: true })) : (_jsx("img", { src: item.previewUrl, alt: item.file.name, className: "h-full w-full object-cover" })), _jsxs("span", { className: "absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded bg-black/65 px-1.5 py-0.5 text-[10px] text-white", children: [item.type === "video" ? _jsx(Film, { size: 10 }) : _jsx(ImageIcon, { size: 10 }), item.type] })] }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "truncate text-xs font-medium text-[#57534E]", children: item.file.name }), _jsx("input", { type: "text", value: item.caption, onChange: function (e) { return updateCaption(item.id, e.target.value); }, placeholder: "M\u00F4 t\u1EA3 ri\u00EAng cho \u1EA3nh/video n\u00E0y...", className: "mt-1.5 w-full rounded-lg border border-[#E6E1DA] bg-white px-3 py-1.5 text-sm focus:border-[#9A6B4C] focus:outline-none" })] }), _jsx("button", { type: "button", onClick: function () { return removeItem(item.id); }, className: "self-end rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 sm:self-center", title: "X\u00F3a", children: _jsx(Trash2, { size: 16 }) })] }, item.id)); }) })), submitting && (_jsxs("div", { className: "mt-4", children: [_jsxs("div", { className: "flex justify-between text-xs text-[#7A756E]", children: [_jsx("span", { children: statusText }), _jsxs("span", { children: [progress, "%"] })] }), _jsx("div", { className: "mt-1 h-2 overflow-hidden rounded-full bg-[#EFECE6]", children: _jsx("div", { className: "h-full bg-[#9A6B4C] transition-all", style: { width: "".concat(progress, "%") } }) })] })), feedback && (_jsx("div", { className: "mt-4 rounded-lg px-4 py-2.5 text-sm ".concat(feedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"), children: feedback.text })), _jsx("button", { type: "submit", disabled: submitting || (!existingMilestone && items.length === 0 && !title.trim()), className: "mt-5 w-full rounded-xl bg-[#9A6B4C] py-3 text-sm font-semibold text-white transition hover:bg-[#83583C] disabled:cursor-not-allowed disabled:opacity-50", children: submitting
                    ? "Đang lưu..."
                    : existingMilestone
                        ? "G\u1ED9p v\u00E0o c\u1ED9t m\u1ED1c ".concat(date, " (").concat(items.length, " t\u1EC7p)")
                        : "T\u1EA1o c\u1ED9t m\u1ED1c ".concat(date, " (").concat(items.length, " t\u1EC7p)") })] }));
};
export default MilestoneUploadForm;
