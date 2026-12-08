import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { initSmoothScroll, rememberScrollOnLeave } from "./lib/motion";
import "./index.css";

initSmoothScroll();
rememberScrollOnLeave(); // refresh keeps your place (restored in App.jsx after the preloader)

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
