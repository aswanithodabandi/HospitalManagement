import React from "react";

const Home = () => {
  return (
    <div className="home-container">
      <div className="container py-5">
        <h1 className="text-center text-white mb-5">
          🏥 Welcome to CityCare Hospital
        </h1>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-heart-pulse fs-1 text-danger"></i>
              <h4 className="mt-3">Emergency Care</h4>
              <p>24/7 emergency services with expert doctors.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-person-badge fs-1 text-primary"></i>
              <h4 className="mt-3">Expert Doctors</h4>
              <p>Highly qualified and experienced specialists.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-calendar-check fs-1 text-success"></i>
              <h4 className="mt-3">Appointments</h4>
              <p>Easy online appointment booking system.</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-capsule fs-1 text-warning"></i>
              <h4 className="mt-3">Pharmacy</h4>
              <p>In-house pharmacy with all medicines available.</p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-hospital fs-1 text-info"></i>
              <h4 className="mt-3">Advanced Equipment</h4>
              <p>Modern technology and diagnostic facilities.</p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="col-md-4">
            <div className="card home-card text-center p-4">
              <i className="bi bi-people fs-1 text-secondary"></i>
              <h4 className="mt-3">Patient Support</h4>
              <p>Friendly staff ensuring comfortable care.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;