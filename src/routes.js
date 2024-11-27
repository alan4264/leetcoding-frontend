import { createBrowserRouter } from "react-router-dom";
import ReviewPage from "src/pages/ReviewPage.jsx";


const browserRouter = createBrowserRouter([
    {
        path: "/",
        Component: "",
        children: [
            {   path: "",
                Component: ReviewPage   },
        ]
    }
]);

export default browserRouter;
