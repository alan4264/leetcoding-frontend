import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import reduxStore from "src/reduxStore.js";
import { RouterProvider } from "react-router-dom";
import browserRouter from "src/routes.js";


const root = createRoot(document.querySelector("#react-root"));
root.render(
    <Provider store={reduxStore}>
        <RouterProvider router={browserRouter} />
    </Provider>
);
