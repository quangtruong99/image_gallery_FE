import { jsx as _jsx } from "react/jsx-runtime";
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
var SearchContext = createContext(undefined);
export var SearchProvider = function (_a) {
    var children = _a.children;
    var _b = useState(""), keyword = _b[0], setKeyword = _b[1];
    return (_jsx(SearchContext.Provider, { value: { keyword: keyword, setKeyword: setKeyword }, children: children }));
};
export var useSearch = function () {
    var context = useContext(SearchContext);
    if (!context) {
        throw new Error("useSearch must be used inside a SearchProvider");
    }
    return context;
};
