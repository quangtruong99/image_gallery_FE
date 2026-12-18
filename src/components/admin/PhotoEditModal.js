import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/admin/PhotoEditModal.tsx
import { useState, useEffect } from "react";
var PhotoEditModal = function (_a) {
    var photo = _a.photo, onClose = _a.onClose, onSave = _a.onSave;
    var _b = useState(""), title = _b[0], setTitle = _b[1];
    var _c = useState(""), description = _c[0], setDescription = _c[1];
    var _d = useState(""), tags = _d[0], setTags = _d[1];
    useEffect(function () {
        var _a;
        if (photo) {
            setTitle(photo.title);
            setDescription(photo.description || "");
            setTags(((_a = photo.tags) !== null && _a !== void 0 ? _a : []).join(", "));
        }
    }, [photo]);
    if (!photo)
        return null;
    var handleSubmit = function () {
        onSave({
            title: title,
            description: description,
            tags: tags
                .split(",")
                .map(function (t) { return t.trim(); })
                .filter(Boolean),
        });
    };
    return (_jsx("div", { className: "fixed inset-0 flex items-center justify-center bg-black/50", children: _jsxs("div", { className: "w-full max-w-md rounded-lg bg-white p-6 shadow-lg", children: [_jsx("h2", { className: "mb-4 text-xl font-semibold text-gray-800", children: "Edit Photo" }), _jsxs("label", { className: "block text-sm font-medium text-gray-700", children: ["Title", _jsx("input", { className: "mt-1 w-full rounded border border-gray-300 px-3 py-2", value: title, onChange: function (e) { return setTitle(e.target.value); } })] }), _jsxs("label", { className: "mt-3 block text-sm font-medium text-gray-700", children: ["Description", _jsx("textarea", { className: "mt-1 w-full rounded border border-gray-300 px-3 py-2", value: description, onChange: function (e) { return setDescription(e.target.value); } })] }), _jsxs("label", { className: "mt-3 block text-sm font-medium text-gray-700", children: ["Tags (comma separated)", _jsx("input", { className: "mt-1 w-full rounded border border-gray-300 px-3 py-2", value: tags, onChange: function (e) { return setTags(e.target.value); } })] }), _jsxs("div", { className: "mt-5 flex justify-end gap-3", children: [_jsx("button", { onClick: onClose, className: "rounded bg-gray-200 px-4 py-2 text-sm hover:bg-gray-300", children: "Cancel" }), _jsx("button", { onClick: handleSubmit, className: "rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700", children: "Save" })] })] }) }));
};
export default PhotoEditModal;
