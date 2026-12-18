import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Images, Sparkles } from "lucide-react";
import UploadForm from "../components/UploadForm";
import MilestoneUploadForm from "../components/MilestoneUploadForm";
var Upload = function () {
    var _a = useState("photo"), activeTab = _a[0], setActiveTab = _a[1];
    return (_jsxs("div", { className: "min-h-screen bg-[#FAF9F7] px-4 pb-12 pt-6 sm:px-6", children: [_jsxs("div", { className: "mx-auto mb-6 flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsx("h1", { className: "font-serif text-2xl font-semibold text-[#262421]", children: activeTab === "photo" ? "Upload Photo" : "Tạo Milestone" }), _jsxs("div", { role: "tablist", "aria-label": "Ch\u1EBF \u0111\u1ED9 t\u1EA3i l\u00EAn", className: "shadow-xs inline-flex rounded-xl border border-[#ECE7E0] bg-white p-1", children: [_jsxs("button", { type: "button", role: "tab", "aria-selected": activeTab === "photo", onClick: function () { return setActiveTab("photo"); }, className: "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ".concat(activeTab === "photo"
                                    ? "bg-[#9A6B4C] text-white"
                                    : "text-[#7A756E] hover:text-[#262421]"), children: [_jsx(Images, { size: 15 }), _jsx("span", { children: "Upload \u1EA3nh" })] }), _jsxs("button", { type: "button", role: "tab", "aria-selected": activeTab === "milestone", onClick: function () { return setActiveTab("milestone"); }, className: "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition ".concat(activeTab === "milestone"
                                    ? "bg-[#9A6B4C] text-white"
                                    : "text-[#7A756E] hover:text-[#262421]"), children: [_jsx(Sparkles, { size: 15 }), _jsx("span", { children: "Milestone" })] })] })] }), activeTab === "photo" ? _jsx(UploadForm, {}) : _jsx(MilestoneUploadForm, {})] }));
};
export default Upload;
