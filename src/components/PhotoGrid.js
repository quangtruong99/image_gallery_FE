import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
var PhotoGrid = function (_a) {
    var photos = _a.photos;
    return (_jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4", children: photos.map(function (photo) { return (_jsxs("div", { className: "relative", children: [_jsx("img", { src: photo.url, alt: photo.title, className: "rounded-lg shadow hover:scale-105 transition-transform duration-200" }), _jsx("p", { className: "text-center text-sm mt-2 text-gray-600", children: photo.title })] }, photo.id)); }) }));
};
export default PhotoGrid;
