import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import store from "./state/store";
import { Provider } from "react-redux";
// Imported last on purpose: the cascade depends on bootstrap coming after our styles.
import "bootstrap/dist/css/bootstrap.min.css";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element");

createRoot(container).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
