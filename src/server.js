import React from "react";
import { createRoot } from "react-dom/client";
import reduxStore from "src/reduxStore.js";
import { Provider } from "react-redux";
import globalCssTheme from "src/../public/styles/theme.js"
import { ThemeProvider } from "@mui/material/styles";
import { RouterProvider } from "react-router-dom";
import browserRouter from "src/routes.js";


const root = createRoot(document.querySelector("#react-root"));
root.render(
    <ThemeProvider theme={globalCssTheme}>
        <Provider store={reduxStore}>
            <RouterProvider router={browserRouter} />
        </Provider>
    </ThemeProvider>
);
