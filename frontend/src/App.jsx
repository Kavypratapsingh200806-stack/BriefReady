
import { Navigate, Route, Routes } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import NewBrief from "./pages/NewBrief";
import Completion from "./pages/Completion";
import BriefDetails from "./pages/BriefDetails";
import ReviewDashboard from "./pages/ReviewDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new-brief" element={<NewBrief />} />

        <Route
          path="/completion/:analysisId"
          element={<Completion />}
        />

        <Route
          path="/brief/:briefId"
          element={<BriefDetails />}
        />

        <Route
          path="/review"
          element={<ReviewDashboard />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
