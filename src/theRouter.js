import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ReviewPage from "src/pages/ReviewPage.jsx";


function TheRouter() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<ReviewPage />} />
            </Routes>
        </Router>
    );
}

export default TheRouter;
