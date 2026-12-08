import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { initSmoothScroll } from "./lib/motion";
import "./index.css";

// Always start at the top (the preloader + intro expect it)
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

initSmoothScroll();


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
