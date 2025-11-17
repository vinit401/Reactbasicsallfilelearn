import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import MoneyState from "./ContextApi/MoneyState.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <MoneyState>
    <App />
  </MoneyState>
  /* </StrictMode> */
);
