import React from "react";
import ReactDOM from "react-dom/client";
import { cssColorVariables } from "@faro-labs/theme";
import App from "./App";
import "./style.css";

for (const [name, value] of Object.entries(cssColorVariables)) {
  document.documentElement.style.setProperty(name, value);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><App /></React.StrictMode>,
);
