import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ReviewPage from "./pages/ReviewPage.jsx";
import { useOldestDueQuery } from "src/features/question/questionApi.js";


function TheRouter() {
    const { data: question, isLoading, refetch: refetchOldestDue} = useOldestDueQuery();
    return (
        <Router>
            <Routes>
                <Route path="/" element={<ReviewPage />} />
            </Routes>
        </Router>
    );
}

export default TheRouter;
