import React, { useState } from "react";
// import cardio.jpg from "./"

const Doctors = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formData, setFormData] = useState({
    patientName: "",
    date: "",
    time: "",
  });
  // https://via.placeholder.com/300x250
  const doctors = [
    {
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: "15+ Years Experience",
      description: "Expert in heart surgeries and angioplasty.",
      image: "https://thumbs.dreamstime.com/z/cardiologist-working-digital-device-hands-lab-wit-doctor-holding-tablet-drawing-heart-title-88757628.jpg",
    },
    {
      name: "Dr. Priya Sharma",
      specialization: "Neurologist",
      experience: "12+ Years Experience",
      description: "Brain and nervous system specialist.",
      image: "https://tse1.mm.bing.net/th/id/OIP.YTCaa-oVXiRsw3ymRZjZ1gHaE8?pid=Api&P=0&h=180",
    },
    {
      name: "Dr. Arjun Reddy",
      specialization: "Orthopedic Surgeon",
      experience: "10+ Years Experience",
      description: "Joint replacement and fracture expert.",
      image: "https://static.vecteezy.com/system/resources/previews/010/508/295/non_2x/orthopedic-doctor-in-his-office-with-a-patient-and-a-model-of-the-foot-free-photo.jpg",
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAppointment = {
      doctorName: selectedDoctor.name,
      patientName: formData.patientName,
      date: formData.date,
      time: formData.time,
    };

    // Get existing appointments
    const existingAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    // Add new appointment
    const updatedAppointments = [...existingAppointments, newAppointment];

    // Save back to localStorage
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

    alert("Appointment Booked Successfully!");

    setSelectedDoctor(null);
    setFormData({ patientName: "", date: "", time: "" });
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">👨‍⚕️ Our Expert Doctors</h2>

      <div className="row g-4">
        {doctors.map((doc, index) => (
          <div className="col-md-4" key={index}>
            <div className="card p-3 h-100 text-center">
              <img
                src={doc.image}
                alt={doc.name}
                className="doctor-img mb-3"
              />
              <h5>{doc.name}</h5>
              <p className="text-primary fw-bold">{doc.specialization}</p>
              <p className="text-muted">{doc.experience}</p>
              <p>{doc.description}</p>
              <button
                className="btn btn-outline-primary"
                onClick={() => setSelectedDoctor(doc)}
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedDoctor && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h4>Book Appointment</h4>
            <p>
              Doctor: <strong>{selectedDoctor.name}</strong>
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="patientName"
                placeholder="Your Name"
                value={formData.patientName}
                onChange={handleChange}
                required
                className="form-control mb-3"
              />

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="form-control mb-3"
              />

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="form-control mb-3"
              />

              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success">
                  Confirm
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setSelectedDoctor(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;