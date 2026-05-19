import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import FleetDashboard from "./Pages/FleetDashboard/FleetDashboard";
import AllCarsPage from "./Pages/AllCarsPage/AllCarsPage";
import BookingPage from "./Pages/BookingPage/BookingPage";
import CarDetails from "./Pages/CarDetails/CarDetails";
import DocumentsPage from "./Pages/DocumentsPage/DocumentsPage";
import Notifications from "./Pages/Notifications/Notifications";
import Support from "./Pages/Support/Support";
import AdminDashboard from "./Pages/AdminDashboard/AdminDashboard";
import StaffDashboard from "./Pages/StaffDashboard/StaffDashboard";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* USER PAGES */}
        <Route path="/dashboard" element={<FleetDashboard />} />
        <Route path="/fleet" element={<AllCarsPage />} />
        <Route path="/car/:id" element={<CarDetails />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/license" element={<DocumentsPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/support" element={<Support />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* STAFF DASHBOARD */}
        <Route
  path="/staff/dashboard"
  element={<StaffDashboard />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;