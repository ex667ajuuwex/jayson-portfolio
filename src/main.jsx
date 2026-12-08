import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { initSmoothScroll, resetScrollToTop } from "./lib/motion";
import "./index.css";

// Always start at the top on load/refresh (the preloader + intro expect it)
initSmoothScroll();
resetScrollToTop();
window.addEventListener("load", resetScrollToTop);
window.addEventListener("pageshow", (e) => e.persisted && resetScrollToTop());

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
