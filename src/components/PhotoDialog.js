import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/PhotoDialog.tsx
import { useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { Calendar, ChevronLeft, ChevronRight, Trash2, X } from "lucide-react";
var PhotoDialog = function (_a) {
    var _b, _c, _d;
    var photo = _a.photo, onClose = _a.onClose, _e = _a.photos, photos = _e === void 0 ? [] : _e, onSelectPhoto = _a.onSelectPhoto, onDelete = _a.onDelete;
    var _f = useState(false), confirmDelete = _f[0], setConfirmDelete = _f[1];
    var currentIndex = photo ? photos.findIndex(function (item) { return item.id === photo.id; }) : -1;
    var canNavigate = Boolean(onSelectPhoto && photos.length > 1 && currentIndex !== -1);
    var goToIndex = function (nextIndex) {
        if (!canNavigate || !onSelectPhoto)
            return;
        var normalized = (nextIndex + photos.length) % photos.length;
        setConfirmDelete(false);
        onSelectPhoto(photos[normalized]);
    };
    var handlePrev = function () { return goToIndex(currentIndex - 1); };
    var handleNext = function () { return goToIndex(currentIndex + 1); };
    useEffect(function () {
        setConfirmDelete(false);
    }, [photo === null || photo === void 0 ? void 0 : photo.id]);
    useEffect(function () {
        if (!photo)
            return;
        var handleKeyDown = function (e) {
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                handlePrev();
            }
            else if (e.key === "ArrowRight") {
                e.preventDefault();
                handleNext();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return function () { return window.removeEventListener("keydown", handleKeyDown); };
    });
    var isVideo = Boolean(((_b = photo === null || photo === void 0 ? void 0 : photo.url) === null || _b === void 0 ? void 0 : _b.match(/\.(mp4|mov|webm|m4v)(\?|$)/i)) ||
        (photo === null || photo === void 0 ? void 0 : photo.type) === "video" ||
        (photo === null || photo === void 0 ? void 0 : photo.mediaType) === "video");
    var captionText = ((_c = photo === null || photo === void 0 ? void 0 : photo.description) === null || _c === void 0 ? void 0 : _c.trim()) || ((_d = photo === null || photo === void 0 ? void 0 : photo.title) === null || _d === void 0 ? void 0 : _d.trim()) || "";
    return (_jsxs(Dialog, { open: !!photo, onClose: onClose, className: "relative z-[9999]", children: [_jsx("div", { className: "fixed inset-0 bg-[#23201D]/95 backdrop-blur-md", "aria-hidden": "true" }), _jsxs("div", { className: "fixed inset-0 flex flex-col justify-between text-white", children: [_jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 sm:px-7", children: [_jsx("div", { className: "min-w-[64px] text-xs font-medium text-white/75 sm:text-sm", children: currentIndex !== -1 && photos.length > 0
                                    ? "".concat(currentIndex + 1, " / ").concat(photos.length)
                                    : "" }), _jsxs("div", { className: "flex items-center gap-2 sm:gap-3", children: [photo && onDelete && !confirmDelete && (_jsxs("button", { type: "button", onClick: function () { return setConfirmDelete(true); }, className: "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-200 transition hover:bg-white/10 hover:text-red-100 sm:text-sm", children: [_jsx(Trash2, { className: "h-4 w-4" }), _jsx("span", { children: "X\u00F3a" })] })), photo && onDelete && confirmDelete && (_jsxs("div", { className: "flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs", children: [_jsx("span", { children: "X\u00F3a m\u1EE5c n\u00E0y?" }), _jsx("button", { type: "button", onClick: function () {
                                                    setConfirmDelete(false);
                                                    onDelete(photo);
                                                }, className: "rounded-full bg-white px-2.5 py-0.5 font-semibold text-red-700 hover:bg-red-50", children: "X\u00F3a" }), _jsx("button", { type: "button", onClick: function () { return setConfirmDelete(false); }, className: "underline", children: "H\u1EE7y" })] })), _jsx("button", { type: "button", onClick: onClose, "aria-label": "\u0110\u00F3ng", className: "rounded-lg p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white", children: _jsx(X, { className: "h-5 w-5" }) })] })] }), _jsxs(Dialog.Panel, { onClick: function (e) {
                            if (e.target === e.currentTarget)
                                onClose();
                        }, className: "relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16", children: [canNavigate && (_jsx("button", { type: "button", onClick: function (e) {
                                    e.stopPropagation();
                                    handlePrev();
                                }, "aria-label": "Xem \u1EA3nh tr\u01B0\u1EDBc", className: "absolute left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 backdrop-blur-sm transition hover:bg-white/20 hover:text-white active:scale-95 sm:left-6", children: _jsx(ChevronLeft, { className: "h-5 w-5" }) })), photo && (_jsx("div", { className: "flex max-h-[70vh] max-w-4xl items-center justify-center", children: isVideo ? (_jsx("video", { src: photo.url, controls: true, autoPlay: true, playsInline: true, className: "max-h-[70vh] max-w-full rounded-2xl shadow-2xl outline-none" }, photo.id)) : (_jsx("img", { src: photo.url, alt: photo.title || captionText || "Kỷ niệm gia đình", className: "max-h-[70vh] max-w-full rounded-2xl object-contain shadow-2xl" })) })), canNavigate && (_jsx("button", { type: "button", onClick: function (e) {
                                    e.stopPropagation();
                                    handleNext();
                                }, "aria-label": "Xem \u1EA3nh ti\u1EBFp theo", className: "absolute right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/85 backdrop-blur-sm transition hover:bg-white/20 hover:text-white active:scale-95 sm:right-6", children: _jsx(ChevronRight, { className: "h-5 w-5" }) }))] }), photo && (_jsxs("div", { className: "mx-auto w-full max-w-3xl px-4 pb-6 pt-3 text-center sm:px-6", children: [captionText && (_jsx("p", { className: "font-serif text-sm font-medium leading-relaxed text-white/95 sm:text-base", children: captionText })), photo.createdAt && (_jsxs("div", { className: "mt-1.5 inline-flex items-center justify-center gap-1.5 text-xs text-white/65", children: [_jsx(Calendar, { className: "h-3.5 w-3.5" }), _jsx("span", { children: photo.createdAt })] }))] }))] })] }));
};
export default PhotoDialog;
