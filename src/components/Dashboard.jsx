import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = ({ appointments }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Filter appointments for this user
  const myAppointments = appointments.filter(
    (appt) => appt.patientEmail === user?.email
  );

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Welcome, {user?.name} 👋</h2>
        <button
          className="btn btn-danger"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <Link to="/doctors" className="text-decoration-none">
            <div className="card text-center shadow-sm p-4 h-100">
              <h4>🩺 Book Appointment</h4>
              <p>Schedule a visit with our doctors.</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/appointments" className="text-decoration-none">
            <div className="card text-center shadow-sm p-4 h-100">
              <h4>📅 My Appointments</h4>
              <p>View your upcoming and past appointments.</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/contact" className="text-decoration-none">
            <div className="card text-center shadow-sm p-4 h-100">
              <h4>📬 Contact Hospital</h4>
              <p>Send a message or ask for support.</p>
            </div>
          </Link>
        </div>
      </div>

      <h3 className="mb-3">My Upcoming Appointments</h3>
      {myAppointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {myAppointments.map((appt, i) => (
                <tr key={i}>
                  <td>{appt.doctorName}</td>
                  <td>{appt.specialization}</td>
                  <td>{appt.date}</td>
                  <td>{appt.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;