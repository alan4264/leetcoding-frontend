import { createBrowserRouter } from "react-router-dom";
import ReviewPage from "src/pages/ReviewPage.jsx";
import LeftBar from "src/layouts/LeftBar.js";


const browserRouter = createBrowserRouter([
    {
        path: "/",
        Component: LeftBar,
        children: [
            {   path: "review",
                Component: ReviewPage   },
        ]
    }
]);

export default browserRouter;
