import { createBrowserRouter } from "react-router-dom";
import ReviewPage from "src/pages/ReviewPage.jsx";
import AddPage from "src/pages/AddPage.jsx";
import LeftBar from "src/layouts/LeftBar.js";


const browserRouter = createBrowserRouter([
    {
        path: "/",
        Component: LeftBar,
        children: [
            {   path: "review",
                Component: ReviewPage   },
            {   path: "add",
                Component: AddPage   },
        ]
    }
]);

export default browserRouter;
