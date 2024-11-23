import React from "react";
import { createRoot } from "react-dom/client";
import TheRouter from "src/TheRouter.js";
import reduxStore from "src/reduxStore.js";
import { Provider } from "react-redux";
import globalCssTheme from "src/../public/styles/theme.js"
import { ThemeProvider } from "@mui/material/styles";


const root = createRoot(document.querySelector("#react-root"));
root.render(
    <ThemeProvider theme={globalCssTheme}>
        <Provider store={reduxStore}>
            <TheRouter />
        </Provider>
    </ThemeProvider>
);
