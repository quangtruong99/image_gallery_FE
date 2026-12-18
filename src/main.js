import { jsx as _jsx } from "react/jsx-runtime";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { SearchProvider } from "./context/SearchContext";
if ("serviceWorker" in navigator && import.meta.env.PROD) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("/sw.js").catch(function (err) {
            console.error("SW register failed:", err);
        });
    });
}
createRoot(document.getElementById("root")).render(_jsx(StrictMode, { children: _jsx(SearchProvider, { children: _jsx(App, {}) }) }));
