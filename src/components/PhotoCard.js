import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Calendar } from "lucide-react";
import PhotoDialog from "./PhotoDialog";
var PhotoCard = function (_a) {
    var _b, _c, _d;
    var photo = _a.photo, _e = _a.photos, photos = _e === void 0 ? [] : _e, onClick = _a.onClick, onSelectPhoto = _a.onSelectPhoto;
    var _f = useState(true), loading = _f[0], setLoading = _f[1];
    var _g = useState(null), selectedPhoto = _g[0], setSelectedPhoto = _g[1];
    var handleOpen = function () {
        if (onSelectPhoto) {
            onSelectPhoto(photo);
        }
        else {
            setSelectedPhoto(photo);
        }
        onClick === null || onClick === void 0 ? void 0 : onClick();
    };
    var activePhoto = onSelectPhoto ? null : selectedPhoto;
    var navigationList = photos.length > 0 ? photos : [photo];
    var displayText = ((_b = photo.caption) === null || _b === void 0 ? void 0 : _b.trim()) || ((_c = photo.description) === null || _c === void 0 ? void 0 : _c.trim()) || ((_d = photo.title) === null || _d === void 0 ? void 0 : _d.trim()) || "";
    var displayDate = photo.date || photo.createdAt || "";
    return (_jsxs(_Fragment, { children: [_jsxs("article", { onClick: handleOpen, className: "group relative mb-5 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-[#EAE5DE] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md", children: [loading && (_jsx("div", { className: "flex h-64 w-full animate-pulse items-center justify-center bg-[#FAF9F6]", children: _jsx("div", { className: "h-7 w-7 animate-spin rounded-full border-4 border-[#EAE5DE] border-t-[#C67D52]" }) })), _jsx("div", { className: "overflow-hidden bg-[#FAF9F6]", children: _jsx("img", { src: photo.url, alt: displayText || "Kỷ niệm gia đình", loading: "lazy", onLoad: function () { return setLoading(false); }, className: "block h-auto max-h-[480px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] ".concat(loading ? "hidden" : "block") }) }), (displayText || displayDate) && (_jsxs("div", { className: "px-5 py-4", children: [displayText && (_jsx("p", { className: "text-sm leading-relaxed text-[#2D2A26]", children: displayText })), displayDate && (_jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-[#8C847A]", children: [_jsx(Calendar, { className: "h-3.5 w-3.5 shrink-0" }), _jsx("span", { children: displayDate })] }))] }))] }), !onSelectPhoto && (_jsx(PhotoDialog, { photo: activePhoto, photos: navigationList, onSelectPhoto: function (next) { return setSelectedPhoto(next); }, onClose: function () { return setSelectedPhoto(null); } }))] }));
};
export default PhotoCard;
