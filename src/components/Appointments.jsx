import React, { useEffect, useState } from "react";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const storedAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);
  }, []);

  // Get unique doctor names
  const doctors = [...new Set(appointments.map(appt => appt.doctorName))];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">📅 Doctor Wise Appointments</h2>

      {appointments.length === 0 ? (
        <p className="text-center">No appointments booked yet.</p>
      ) : (
        doctors.map((doctor, index) => {
          const doctorAppointments = appointments.filter(
            (appt) => appt.doctorName === doctor
          );

          return (
            <div key={index} className="mb-5">
              <h4 className="text-primary mb-3">{doctor}</h4>

              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>Patient Name</th>
                      <th>Date</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctorAppointments.map((appt, i) => (
                      <tr key={i}>
                        <td>{appt.patientName}</td>
                        <td>{appt.date}</td>
                        <td>{appt.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Appointments;