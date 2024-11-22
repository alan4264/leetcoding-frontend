import React from "react";
import { createRoot } from "react-dom/client";
import TheRouter from "./theRouter.js";
import reduxStore from "./reduxStore.js";
import { Provider } from "react-redux";
import globalCssTheme from "../public/styles/theme.js"
import { ThemeProvider } from "@mui/material/styles";

const root = createRoot(document.querySelector("#react-root"));

root.render(
    <React.StrictMode>
        <ThemeProvider theme={globalCssTheme}>
            <Provider store={reduxStore}>
                <TheRouter />
            </Provider>
        </ThemeProvider>
    </React.StrictMode>
);
