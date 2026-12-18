import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
var Navbar = function () {
    return (_jsxs("nav", { className: "bg-white shadow-md px-6 py-4 flex justify-between items-center", children: [_jsx(Link, { to: "/", className: "text-xl font-bold text-blue-600", children: "ImageGallery" }), _jsxs("div", { className: "flex gap-4", children: [_jsx(Link, { to: "/", className: "hover:text-blue-500", children: "Gallery" }), _jsx(Link, { to: "/upload", className: "hover:text-blue-500", children: "Upload" })] })] }));
};
export default Navbar;
