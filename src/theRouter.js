import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OldestDuePage from "./pages/OldestDuePage.jsx";

function TheRouter() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<OldestDuePage />} />
            </Routes>
        </Router>
    );
}

export default TheRouter;
