import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";
import store from "./store.js";
import { Provider } from "react-redux";

const root = createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>
);
