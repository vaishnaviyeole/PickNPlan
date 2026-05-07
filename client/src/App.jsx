import { Routes, Route } from "react-router-dom";

import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Leaderboard from "./Leaderboard";
import Activities from "./Activities";
import Home from "./Home";

// Admin
import AdminDashboard from "./AdminDashboard";
import AdminSuggestions from "./AdminSuggestions";
import AdminActivities from "./AdminActivities";
import AdminPoll from "./AdminPoll";
import AdminSignup from "./AdminSignup";
import AdminLogin from "./AdminLogin";
import AdminPollResults from "./AdminPollResults";

import Suggest from "./Suggest";
import MySuggestion from "./MySuggestion";
import Poll from "./Poll";
import SpinWheel from "./SpinWheel";
import AdminSpin from "./AdminSpin";

import Notifications from "./Notifications";
import MarkAttendance from "./MarkAttendance";
import AdminAttendance from "./AdminAttendance";

import AttendanceCalendar from "./AttendanceCalendar";
import AddEvent from "./AddEvent";
import StudentCalendar from "./StudentCalendar";
import ActivityHistory from "./ActivityHistory";
import Feedback from "./Feedback";
import ViewFeedback from "./ViewFeedback";

import StudentFeedback from "./StudentFeedback";


function App() {
  return (
    <Routes>

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Student */}
      <Route path="/student-signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/Dashboard" element={<Dashboard />} /> {/* ✅ FIXED */}
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/activities" element={<Activities />} />

      {/* Admin */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/admin/suggestions" element={<AdminSuggestions />} />
      <Route path="/admin/activities" element={<AdminActivities />} />
      <Route path="/admin/poll" element={<AdminPoll />} />
      <Route path="/admin-signup" element={<AdminSignup />} />
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin/poll-results" element={<AdminPollResults />} />

      {/* Features */}
      <Route path="/suggest" element={<Suggest />} />
      <Route path="/my-suggestions" element={<MySuggestion />} />
      <Route path="/poll" element={<Poll />} />

      <Route path="/spin" element={<SpinWheel />} />
      <Route path="/admin-spin" element={<AdminSpin />} />

      <Route path="/notifications" element={<Notifications />} />

      {/* ✅ Attendance route (important fix) */}
      <Route path="/mark" element={<MarkAttendance />} />
      <Route path="/admin-attendance" element={<AdminAttendance />} />

      <Route path="/calendar" element={<AttendanceCalendar />} />
      <Route path="/add-event" element={<AddEvent />} />
      <Route path="/student-calendar" element={<StudentCalendar />} />

      <Route path="/history" element={<ActivityHistory />} />
      <Route path="/feedback" element={<Feedback />} />
        <Route path="/view-feedback" element={<ViewFeedback />} />
        <Route path="/student-feedback" element={<StudentFeedback />} />


    </Routes>
  );
}

export default App;