import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Calendar, Heart, Play, Video } from "lucide-react";
function resolveVideoPoster(url, poster) {
    if (poster)
        return poster;
    if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
        return undefined;
    }
    return url
        .replace("/upload/", "/upload/w_600,so_0,q_auto,f_auto/")
        .replace(/\.(mp4|mov|webm|mkv|m4v)(\?|$)/i, ".jpg");
}
var ImageCard = function (_a) {
    var _b, _c, _d, _e;
    var photo = _a.photo, onClick = _a.onClick, onToggleLike = _a.onToggleLike, _f = _a.isDeleteMode, isDeleteMode = _f === void 0 ? false : _f, _g = _a.isSelected, isSelected = _g === void 0 ? false : _g, onSelectToggle = _a.onSelectToggle;
    var _h = useState(false), loaded = _h[0], setLoaded = _h[1];
    var isVideo = photo.mediaType === "video" ||
        photo.type === "video" ||
        Boolean((_b = photo.url) === null || _b === void 0 ? void 0 : _b.match(/\.(mp4|mov|webm|m4v)(\?|$)/i));
    var displayCaption = ((_c = photo.caption) === null || _c === void 0 ? void 0 : _c.trim()) || ((_d = photo.description) === null || _d === void 0 ? void 0 : _d.trim()) || ((_e = photo.title) === null || _e === void 0 ? void 0 : _e.trim()) || "";
    var displayDate = photo.date || photo.createdAt || "";
    var posterUrl = resolveVideoPoster(photo.url, photo.poster);
    var handleCardClick = function () {
        if (isDeleteMode) {
            onSelectToggle === null || onSelectToggle === void 0 ? void 0 : onSelectToggle(photo.id);
        }
        else {
            onClick();
        }
    };
    return (_jsxs("article", { onClick: handleCardClick, className: "group relative mb-5 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ".concat(isSelected ? "border-[#C67D52] ring-4 ring-[#C67D52]/30" : "border-[#EAE5DE]"), children: [_jsxs("div", { className: "relative overflow-hidden bg-[#FAF9F6]", children: [!loaded && _jsx("div", { className: "h-56 w-full animate-pulse bg-[#EAE5DE]/60" }), isVideo ? (_jsxs(_Fragment, { children: [_jsx("video", { src: photo.url, poster: posterUrl, preload: "metadata", muted: true, onLoadedData: function () { return setLoaded(true); }, className: "block h-auto max-h-[480px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ".concat(loaded ? "opacity-100" : "opacity-0") }), _jsxs("div", { className: "pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#2D2A26]/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm", children: [_jsx(Video, { className: "h-3.5 w-3.5" }), _jsx("span", { children: "Video" })] }), _jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-[#2D2A26]/10 transition-colors group-hover:bg-[#2D2A26]/20", children: _jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#C67D52] shadow-md transition-transform duration-300 group-hover:scale-110", children: _jsx(Play, { className: "ml-0.5 h-5 w-5 fill-[#C67D52]" }) }) })] })) : (_jsx("img", { src: photo.url, alt: displayCaption || "Kỷ niệm gia đình", loading: "lazy", onLoad: function () { return setLoaded(true); }, className: "block h-auto max-h-[480px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ".concat(loaded ? "opacity-100" : "opacity-0") })), !isDeleteMode && onToggleLike && (_jsx("button", { type: "button", onClick: function (e) {
                            e.stopPropagation();
                            onToggleLike(photo.id);
                        }, "aria-label": "Y\u00EAu th\u00EDch", className: "absolute right-3 top-3 z-20 rounded-full bg-[#2D2A26]/45 p-2 text-white backdrop-blur-sm transition hover:bg-[#2D2A26]/75", children: _jsx(Heart, { size: 16, className: photo.liked ? "fill-[#C67D52] text-[#C67D52]" : "text-white" }) })), isDeleteMode && (_jsx("input", { type: "checkbox", checked: isSelected, onChange: function () { return onSelectToggle === null || onSelectToggle === void 0 ? void 0 : onSelectToggle(photo.id); }, onClick: function (e) { return e.stopPropagation(); }, "aria-label": "Ch\u1ECDn m\u1EE5c \u0111\u1EC3 x\u00F3a", className: "absolute left-3 top-3 z-20 h-5 w-5 cursor-pointer rounded accent-[#C67D52]" }))] }), (displayCaption || displayDate) && (_jsxs("div", { className: "px-5 py-4", children: [displayCaption && (_jsx("p", { className: "text-sm leading-relaxed text-[#2D2A26]", children: displayCaption })), displayDate && (_jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-[#8C847A]", children: [_jsx(Calendar, { className: "h-3.5 w-3.5 shrink-0" }), _jsx("span", { children: displayDate })] }))] }))] }));
};
export default ImageCard;
