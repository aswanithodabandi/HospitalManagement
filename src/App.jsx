import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Patients from "./components/Patients";
import Doctors from "./components/Doctors";
import Appointments from "./components/Appointments";
import Contact from "./components/Contact";
import Dashboard from "./components/Dashboard"; // ✅ Add Dashboard
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [appointments, setAppointments] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("appointments");
    if (saved) {
      setAppointments(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever appointments change
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-fill">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/contact" element={<Contact />} />

            {/* Dashboard Route (protected) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard appointments={appointments} />
                </ProtectedRoute>
              }
            />

            {/* Doctors Page */}
            <Route
              path="/doctors"
              element={
                <Doctors
                  appointments={appointments}
                  setAppointments={setAppointments}
                />
              }
            />

            {/* Appointments Page */}
            <Route
              path="/appointments"
              element={<Appointments appointments={appointments} />}
            />

            {/* Protected Patients Page */}
            <Route
              path="/patients"
              element={
                <ProtectedRoute>
                  <Patients />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;