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
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Check, Film, Heart, Images, MapPin, Pencil, RotateCcw, Sparkles, Trash2, X, } from "lucide-react";
import { milestoneService, } from "@/services/milestoneService";
function normalizeText(value) {
    return typeof value === "string" ? value.normalize("NFC") : "";
}
function useRevealOnScroll(replayKey) {
    var ref = useRef(null);
    var _a = useState(false), visible = _a[0], setVisible = _a[1];
    useEffect(function () {
        setVisible(false);
        var el = ref.current;
        if (!el)
            return;
        var observer = new IntersectionObserver(function (_a) {
            var entry = _a[0];
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
        observer.observe(el);
        return function () { return observer.disconnect(); };
    }, [replayKey]);
    return { ref: ref, visible: visible };
}
var MilestoneCard = function (_a) {
    var _b;
    var m = _a.milestone, index = _a.index, darkMode = _a.darkMode, replayKey = _a.replayKey, onOpen = _a.onOpen, onEdit = _a.onEdit, onDelete = _a.onDelete;
    var _c = useRevealOnScroll(replayKey), ref = _c.ref, visible = _c.visible;
    var hero = (_b = m.media.find(function (x) { return x.isHighlight; })) !== null && _b !== void 0 ? _b : m.media[0];
    var rest = m.media.filter(function (x) { return x._id !== (hero === null || hero === void 0 ? void 0 : hero._id); });
    var extraCount = Math.max(0, m.media.length - 5);
    var title = normalizeText(m.title);
    var description = normalizeText(m.description);
    var location = normalizeText(m.location);
    return (_jsxs("article", { ref: ref, style: { transitionDelay: "".concat(Math.min(index * 80, 240), "ms") }, className: "relative pl-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-16 ".concat(visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"), children: [_jsx("span", { className: "pointer-events-none absolute left-3 top-6 z-10 h-2 w-2 -translate-x-1/2 rounded-full sm:left-6 ".concat(darkMode ? "bg-stone-600" : "bg-[#CFC5B7]") }), _jsxs("div", { className: "shadow-xs overflow-hidden rounded-2xl border ".concat(darkMode ? "border-stone-800 bg-stone-900/70" : "border-[#ECE7E0] bg-white"), children: [_jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 ".concat(darkMode ? "border-stone-800" : "border-[#ECE7E0]/70"), children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [_jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-[#9A6B4C]/15 px-3 py-0.5 text-xs font-semibold text-[#9A6B4C]", children: [_jsx(Calendar, { size: 12 }), " ", m.dateKey] }), location && (_jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-[#7A756E]", children: [_jsx(MapPin, { size: 12 }), " ", location] }))] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-[#7A756E]", children: [_jsx(Images, { size: 13 }), " ", m.media.length] }), _jsxs("button", { type: "button", onClick: function () { return onEdit(m); }, className: "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition ".concat(darkMode
                                            ? "border-stone-700 text-stone-200 hover:bg-stone-800"
                                            : "border-[#E6E1DA] text-[#57534E] hover:bg-[#FAF9F7]"), children: [_jsx(Pencil, { size: 12 }), " S\u1EEDa"] }), _jsx("button", { type: "button", onClick: function () { return onDelete(m._id); }, className: "rounded-lg border border-[#E6E1DA] p-1.5 text-red-600 hover:bg-red-50", title: "X\u00F3a c\u1ED9t m\u1ED1c", children: _jsx(Trash2, { size: 13 }) })] })] }), _jsxs("div", { className: "p-5", children: [_jsx("h2", { className: "font-serif text-xl font-semibold", children: title }), description && (_jsx("p", { className: "mt-1.5 whitespace-pre-line text-sm text-[#7A756E]", children: description })), m.media.length > 0 && (_jsxs("div", { className: "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3", children: [hero && (_jsxs("button", { type: "button", onClick: function () {
                                            var realIdx = m.media.findIndex(function (x) { return x._id === hero._id; });
                                            onOpen(m, realIdx >= 0 ? realIdx : 0);
                                        }, className: "group relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-900 sm:col-span-2", children: [hero.type === "video" ? (_jsx("video", { src: hero.url, className: "h-full w-full object-cover", muted: true, playsInline: true })) : (_jsx("img", { src: hero.url, alt: normalizeText(hero.caption) || title, loading: "lazy", className: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" })), hero.isHighlight && (_jsxs("span", { className: "absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-amber-200", children: [_jsx(Heart, { size: 11, className: "fill-amber-200" }), " N\u1ED5i b\u1EADt"] })), hero.caption && (_jsx("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-xs text-white", children: normalizeText(hero.caption) }))] })), rest.length > 0 && (_jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-1", children: rest.slice(0, 4).map(function (item, i) {
                                            var realIdx = m.media.findIndex(function (x) { return x._id === item._id; });
                                            var isLastWithMore = i === 3 && extraCount > 0;
                                            var itemCaption = normalizeText(item.caption);
                                            return (_jsxs("button", { type: "button", onClick: function () { return onOpen(m, realIdx >= 0 ? realIdx : 0); }, className: "group relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-900", children: [item.type === "video" ? (_jsx("video", { src: item.url, className: "h-full w-full object-cover", muted: true, playsInline: true })) : (_jsx("img", { src: item.url, alt: itemCaption || title, loading: "lazy", className: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" })), item.type === "video" && !isLastWithMore && (_jsx("span", { className: "absolute right-2 top-2 rounded bg-black/65 p-1 text-white", children: _jsx(Film, { size: 12 }) })), isLastWithMore ? (_jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/65 text-white backdrop-blur-[1px]", children: [_jsxs("span", { className: "text-xl font-semibold", children: ["+", extraCount] }), _jsx("span", { className: "text-[11px] text-white/85", children: "Xem t\u1EA5t c\u1EA3" })] })) : (itemCaption && (_jsx("div", { className: "absolute inset-x-0 bottom-0 truncate bg-black/60 px-2.5 py-1.5 text-left text-[11px] text-white", children: itemCaption })))] }, item._id));
                                        }) }))] }))] })] })] }));
};
var Milestones = function (_a) {
    var _b = _a.darkMode, darkMode = _b === void 0 ? false : _b;
    var _c = useState([]), milestones = _c[0], setMilestones = _c[1];
    var _d = useState(true), loading = _d[0], setLoading = _d[1];
    var _e = useState("ALL"), selectedDate = _e[0], setSelectedDate = _e[1];
    var _f = useState(0), replayKey = _f[0], setReplayKey = _f[1];
    var _g = useState(null), editing = _g[0], setEditing = _g[1];
    var _h = useState(false), saving = _h[0], setSaving = _h[1];
    var _j = useState(null), lightbox = _j[0], setLightbox = _j[1];
    var spineRef = useRef(null);
    var barRef = useRef(null);
    var dotRef = useRef(null);
    var fetchList = function () { return __awaiter(void 0, void 0, void 0, function () {
        var data, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, 3, 4]);
                    setLoading(true);
                    return [4 /*yield*/, milestoneService.getAll("desc")];
                case 1:
                    data = _a.sent();
                    setMilestones(data);
                    return [3 /*break*/, 4];
                case 2:
                    err_1 = _a.sent();
                    console.error("Failed to fetch milestones:", err_1);
                    return [3 /*break*/, 4];
                case 3:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    useEffect(function () {
        fetchList();
    }, []);
    var lightboxMilestone = useMemo(function () {
        var _a;
        if (!lightbox)
            return null;
        return (_a = milestones.find(function (m) { return m._id === lightbox.milestoneId; })) !== null && _a !== void 0 ? _a : null;
    }, [lightbox, milestones]);
    var activeMedia = useMemo(function () {
        if (!lightbox || !lightboxMilestone || lightboxMilestone.media.length === 0) {
            return null;
        }
        var safeIdx = Math.min(Math.max(0, lightbox.index), lightboxMilestone.media.length - 1);
        return lightboxMilestone.media[safeIdx];
    }, [lightbox, lightboxMilestone]);
    var goPrevMedia = function () {
        if (!lightboxMilestone || lightboxMilestone.media.length <= 1)
            return;
        var len = lightboxMilestone.media.length;
        setLightbox(function (prev) {
            return prev ? __assign(__assign({}, prev), { index: (prev.index - 1 + len) % len }) : null;
        });
    };
    var goNextMedia = function () {
        if (!lightboxMilestone || lightboxMilestone.media.length <= 1)
            return;
        var len = lightboxMilestone.media.length;
        setLightbox(function (prev) { return (prev ? __assign(__assign({}, prev), { index: (prev.index + 1) % len }) : null); });
    };
    useEffect(function () {
        var onKey = function (e) {
            if (e.key === "Escape") {
                setLightbox(null);
                setEditing(null);
            }
            if (!lightboxMilestone)
                return;
            if (e.key === "ArrowLeft")
                goPrevMedia();
            if (e.key === "ArrowRight")
                goNextMedia();
        };
        window.addEventListener("keydown", onKey);
        return function () { return window.removeEventListener("keydown", onKey); };
    }, [lightboxMilestone]);
    var dateBounds = useMemo(function () {
        if (milestones.length === 0)
            return { min: undefined, max: undefined };
        var sorted = __spreadArray([], milestones.map(function (m) { return m.dateKey; }), true).sort();
        return { min: sorted[0], max: sorted[sorted.length - 1] };
    }, [milestones]);
    var visible = useMemo(function () {
        if (selectedDate === "ALL")
            return milestones;
        return milestones.filter(function (m) { return m.dateKey === selectedDate; });
    }, [milestones, selectedDate]);
    useEffect(function () {
        if (loading || visible.length === 0)
            return;
        var spine = spineRef.current;
        if (!spine)
            return;
        var scrollContainer = spine.parentElement;
        while (scrollContainer && scrollContainer !== document.body) {
            var style = getComputedStyle(scrollContainer);
            if (/(auto|scroll)/.test(style.overflowY) &&
                scrollContainer.scrollHeight > scrollContainer.clientHeight) {
                break;
            }
            scrollContainer = scrollContainer.parentElement;
        }
        var target = scrollContainer && scrollContainer !== document.body ? scrollContainer : window;
        var rafId = 0;
        var update = function () {
            rafId = 0;
            var spineRect = spine.getBoundingClientRect();
            var trackTop = 8;
            var trackHeight = Math.max(1, spineRect.height - 16);
            var viewTop = target === window ? 0 : target.getBoundingClientRect().top;
            var viewHeight = target === window ? window.innerHeight : target.clientHeight;
            var anchorY = viewTop + viewHeight * 0.45;
            var rawRatio = (anchorY - (spineRect.top + trackTop)) / trackHeight;
            var ratio = Math.min(1, Math.max(0, rawRatio));
            if (barRef.current) {
                barRef.current.style.height = "".concat(ratio * trackHeight, "px");
            }
            if (dotRef.current) {
                dotRef.current.style.transform = "translate3d(-50%, ".concat(trackTop + ratio * trackHeight - 8, "px, 0)");
            }
        };
        var onScroll = function () {
            if (!rafId)
                rafId = requestAnimationFrame(update);
        };
        update();
        target.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return function () {
            if (rafId)
                cancelAnimationFrame(rafId);
            target.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [loading, visible.length, selectedDate, replayKey]);
    var handleSaveEdit = function () { return __awaiter(void 0, void 0, void 0, function () {
        var updated_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!editing)
                        return [2 /*return*/];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    setSaving(true);
                    return [4 /*yield*/, milestoneService.updateMeta(editing.id, {
                            title: normalizeText(editing.title).trim(),
                            description: normalizeText(editing.description).trim(),
                            location: normalizeText(editing.location).trim(),
                        })];
                case 2:
                    updated_1 = _a.sent();
                    setMilestones(function (prev) { return prev.map(function (m) { return (m._id === updated_1._id ? updated_1 : m); }); });
                    setEditing(null);
                    return [3 /*break*/, 4];
                case 3:
                    setSaving(false);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    var handleDeleteMedia = function (milestoneId, mediaId) { return __awaiter(void 0, void 0, void 0, function () {
        var updated;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, milestoneService.deleteMedia(milestoneId, mediaId)];
                case 1:
                    updated = _a.sent();
                    setMilestones(function (prev) { return prev.map(function (m) { return (m._id === updated._id ? updated : m); }); });
                    if (updated.media.length === 0) {
                        setLightbox(null);
                    }
                    else {
                        setLightbox(function (prev) {
                            return prev
                                ? {
                                    milestoneId: updated._id,
                                    index: Math.min(prev.index, updated.media.length - 1),
                                }
                                : null;
                        });
                    }
                    return [2 /*return*/];
            }
        });
    }); };
    var handleDeleteMilestone = function (milestoneId) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, milestoneService.deleteMilestone(milestoneId)];
                case 1:
                    _a.sent();
                    setMilestones(function (prev) { return prev.filter(function (m) { return m._id !== milestoneId; }); });
                    if ((lightbox === null || lightbox === void 0 ? void 0 : lightbox.milestoneId) === milestoneId) {
                        setLightbox(null);
                    }
                    return [2 /*return*/];
            }
        });
    }); };
    return (_jsxs("div", { className: "min-h-screen px-4 py-8 sm:px-6 ".concat(darkMode ? "bg-[#181614] text-stone-100" : "bg-[#FAF9F7] text-[#262421]"), children: [_jsxs("div", { className: "mx-auto max-w-4xl", children: [_jsxs("div", { className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", children: [_jsxs("div", { children: [_jsxs("div", { className: "inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#9A6B4C]", children: [_jsx(Sparkles, { size: 14 }), _jsx("span", { children: "H\u00E0nh tr\u00ECnh theo ng\u00E0y" })] }), _jsx("h1", { className: "mt-1 font-serif text-3xl font-semibold", children: "C\u1ED9t m\u1ED1c & K\u1EF7 ni\u1EC7m" })] }), _jsxs("div", { className: "flex items-center gap-2.5", children: [_jsxs("span", { className: "text-sm text-[#7A756E]", children: [milestones.length, " c\u1ED9t m\u1ED1c \u00B7", " ", milestones.reduce(function (sum, m) { return sum + m.media.length; }, 0), " t\u1EC7p"] }), _jsxs("button", { type: "button", onClick: function () { return setReplayKey(function (k) { return k + 1; }); }, className: "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ".concat(darkMode
                                            ? "border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800"
                                            : "border-[#E6E1DA] bg-white text-[#57534E] hover:bg-[#F5F2ED]"), children: [_jsx(RotateCcw, { size: 13 }), " Replay"] })] })] }), milestones.length > 0 && (_jsxs("div", { className: "sticky top-[calc(env(safe-area-inset-top)+4rem)] z-30 mb-8 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border p-3 backdrop-blur ".concat(darkMode
                            ? "bg-[#181614]/92 border-stone-800"
                            : "bg-white/92 border-[#ECE7E0]"), children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx("button", { type: "button", onClick: function () { return setSelectedDate("ALL"); }, className: "rounded-lg px-3.5 py-1.5 text-xs font-medium transition ".concat(selectedDate === "ALL"
                                            ? darkMode
                                                ? "bg-amber-300 text-[#181614]"
                                                : "bg-[#9A6B4C] text-white"
                                            : darkMode
                                                ? "bg-stone-900 text-stone-300 hover:bg-stone-800"
                                                : "bg-[#FAF9F7] text-[#57534E] hover:bg-[#EFECE6]"), children: "T\u1EA5t c\u1EA3 ng\u00E0y" }), _jsx("input", { type: "date", value: selectedDate === "ALL" ? "" : selectedDate, min: dateBounds.min, max: dateBounds.max, "aria-label": "Ch\u1ECDn ng\u00E0y c\u1ED9t m\u1ED1c", onChange: function (e) { return setSelectedDate(e.target.value || "ALL"); }, className: "rounded-lg border px-3 py-1.5 text-xs outline-none transition ".concat(darkMode
                                            ? "border-stone-700 bg-stone-900 text-stone-100"
                                            : "border-[#E6E1DA] bg-[#FAF9F7] text-[#262421]") }), _jsx("datalist", { id: "milestone-dates", children: milestones.map(function (m) { return (_jsx("option", { value: m.dateKey }, m.dateKey)); }) })] }), _jsxs("div", { className: "flex items-center gap-2 text-xs text-[#7A756E]", children: [_jsxs("span", { children: [visible.length, " c\u1ED9t m\u1ED1c"] }), selectedDate !== "ALL" && (_jsx("button", { type: "button", onClick: function () { return setSelectedDate("ALL"); }, className: "rounded-md px-2 py-1 font-medium text-[#9A6B4C] hover:bg-[#9A6B4C]/10", children: "X\u00F3a l\u1ECDc" }))] })] })), loading && (_jsx("p", { className: "py-16 text-center text-sm text-[#7A756E]", children: "\u0110ang t\u1EA3i..." })), !loading && visible.length === 0 && (_jsxs("div", { className: "space-y-3 rounded-2xl border border-dashed border-[#D6CFC5] p-12 text-center text-sm text-[#7A756E]", children: [_jsx("p", { children: selectedDate !== "ALL"
                                    ? "Kh\u00F4ng c\u00F3 c\u1ED9t m\u1ED1c n\u00E0o v\u00E0o ng\u00E0y ".concat(selectedDate, ".")
                                    : "Chưa có cột mốc nào. Vào Upload → Tạo Milestone để thêm." }), selectedDate !== "ALL" && (_jsx("button", { type: "button", onClick: function () { return setSelectedDate("ALL"); }, className: "rounded-lg bg-[#9A6B4C] px-4 py-1.5 text-xs font-medium text-white hover:opacity-95", children: "Xem t\u1EA5t c\u1EA3 ng\u00E0y" }))] })), !loading && visible.length > 0 && (_jsxs("div", { ref: spineRef, className: "relative space-y-8", children: [_jsx("div", { className: "absolute left-3 top-2 h-[calc(100%-16px)] w-px -translate-x-1/2 bg-[#DDD5C9] sm:left-6" }), _jsx("div", { ref: barRef, className: "pointer-events-none absolute left-3 top-2 w-px -translate-x-1/2 bg-[#9A6B4C] sm:left-6", style: { height: "0px" } }), _jsx("span", { ref: dotRef, className: "pointer-events-none absolute left-3 top-2 z-20 h-4 w-4 rounded-full bg-[#9A6B4C] ring-4 ring-[#9A6B4C]/25 will-change-transform sm:left-6", style: { transform: "translate3d(-50%, -8px, 0)" } }), visible.map(function (m, idx) { return (_jsx(MilestoneCard, { milestone: m, index: idx, darkMode: darkMode, replayKey: replayKey, onOpen: function (milestone, mediaIndex) {
                                    return setLightbox({ milestoneId: milestone._id, index: mediaIndex });
                                }, onEdit: function (item) {
                                    return setEditing({
                                        id: item._id,
                                        title: normalizeText(item.title),
                                        description: normalizeText(item.description),
                                        location: normalizeText(item.location),
                                    });
                                }, onDelete: handleDeleteMilestone }, m._id)); })] }))] }), editing && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4", onClick: function () { return setEditing(null); }, children: _jsxs("div", { className: "w-full max-w-md rounded-2xl bg-white p-6 text-[#262421] shadow-2xl", onClick: function (e) { return e.stopPropagation(); }, children: [_jsx("h3", { className: "font-serif text-lg font-semibold", children: "S\u1EEDa c\u1ED9t m\u1ED1c" }), _jsxs("div", { className: "mt-4 space-y-3", children: [_jsx("input", { type: "text", value: editing.title, onChange: function (e) {
                                        return setEditing(function (p) { return (p ? __assign(__assign({}, p), { title: e.target.value }) : null); });
                                    }, placeholder: "Ti\u00EAu \u0111\u1EC1", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm" }), _jsx("input", { type: "text", value: editing.location, onChange: function (e) {
                                        return setEditing(function (p) { return (p ? __assign(__assign({}, p), { location: e.target.value }) : null); });
                                    }, placeholder: "\u0110\u1ECBa \u0111i\u1EC3m", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm" }), _jsx("textarea", { rows: 4, value: editing.description, onChange: function (e) {
                                        return setEditing(function (p) { return (p ? __assign(__assign({}, p), { description: e.target.value }) : null); });
                                    }, placeholder: "M\u00F4 t\u1EA3", className: "w-full rounded-lg border border-[#E6E1DA] px-3 py-2 text-sm" })] }), _jsxs("div", { className: "mt-5 flex justify-end gap-2", children: [_jsx("button", { type: "button", onClick: function () { return setEditing(null); }, className: "rounded-lg border border-[#E6E1DA] px-4 py-2 text-xs", children: "H\u1EE7y" }), _jsxs("button", { type: "button", disabled: saving, onClick: handleSaveEdit, className: "inline-flex items-center gap-1 rounded-lg bg-[#9A6B4C] px-4 py-2 text-xs font-medium text-white", children: [_jsx(Check, { size: 14 }), " ", saving ? "Đang lưu..." : "Lưu"] })] })] }) })), lightbox && lightboxMilestone && activeMedia && (_jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4", onClick: function () { return setLightbox(null); }, children: _jsxs("div", { className: "w-full max-w-4xl overflow-hidden rounded-2xl bg-white text-[#262421] shadow-2xl", onClick: function (e) { return e.stopPropagation(); }, children: [_jsxs("div", { className: "flex items-center justify-between border-b border-[#ECE7E0] px-4 py-3", children: [_jsxs("div", { className: "min-w-0", children: [_jsxs("p", { className: "text-xs text-[#9A6B4C]", children: [lightboxMilestone.dateKey, " \u00B7 ", normalizeText(lightboxMilestone.title), " (", lightbox.index + 1, "/", lightboxMilestone.media.length, ")"] }), _jsx("p", { className: "truncate text-sm font-medium", children: normalizeText(activeMedia.caption) || "Không có chú thích" })] }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx("button", { type: "button", onClick: function () {
                                                return handleDeleteMedia(lightboxMilestone._id, activeMedia._id);
                                            }, className: "rounded-lg p-1.5 text-red-600 hover:bg-red-50", title: "X\u00F3a t\u1EC7p n\u00E0y", children: _jsx(Trash2, { size: 16 }) }), _jsx("button", { type: "button", onClick: function () { return setLightbox(null); }, className: "rounded-lg p-1.5 text-stone-500 hover:bg-stone-100", children: _jsx(X, { size: 18 }) })] })] }), _jsxs("div", { className: "relative flex items-center justify-center bg-stone-950", children: [activeMedia.type === "video" ? (_jsx("video", { src: activeMedia.url, controls: true, autoPlay: true, playsInline: true, className: "max-h-[70vh] w-full" }, activeMedia._id)) : (_jsx("img", { src: activeMedia.url, alt: normalizeText(activeMedia.caption) ||
                                        normalizeText(lightboxMilestone.title), className: "max-h-[70vh] w-full object-contain" })), lightboxMilestone.media.length > 1 && (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", onClick: goPrevMedia, className: "absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80", "aria-label": "\u1EA2nh tr\u01B0\u1EDBc", children: "\u2190" }), _jsx("button", { type: "button", onClick: goNextMedia, className: "absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 px-3 py-2 text-sm font-semibold text-white hover:bg-black/80", "aria-label": "\u1EA2nh ti\u1EBFp theo", children: "\u2192" })] }))] }), lightboxMilestone.media.length > 1 && (_jsx("div", { className: "flex gap-2 overflow-x-auto border-t border-[#ECE7E0] bg-[#FAF9F7] p-3", children: lightboxMilestone.media.map(function (item, i) { return (_jsx("button", { type: "button", onClick: function () {
                                    return setLightbox(function (prev) { return (prev ? __assign(__assign({}, prev), { index: i }) : null); });
                                }, className: "h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition ".concat(i === lightbox.index
                                    ? "border-[#9A6B4C]"
                                    : "border-transparent opacity-65 hover:opacity-100"), children: item.type === "video" ? (_jsx("video", { src: item.url, className: "h-full w-full object-cover", muted: true, playsInline: true })) : (_jsx("img", { src: item.url, alt: "", className: "h-full w-full object-cover" })) }, item._id)); }) }))] }) }))] }));
};
export default Milestones;
