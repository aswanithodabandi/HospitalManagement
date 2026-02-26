import { useState, useEffect } from "react";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [treatment, setTreatment] = useState("");

  useEffect(() => {
    // Load patients and doctors from localStorage
    setPatients(JSON.parse(localStorage.getItem("patients")) || []);
    setDoctors(JSON.parse(localStorage.getItem("doctors")) || []);
  }, []);

  const handleAddPatient = (e) => {
    e.preventDefault();
    if(!name || !email || !doctorId || !treatment){
      alert("All fields are required!");
      return;
    }

    const doctor = doctors.find(d => d.id === parseInt(doctorId));
    const newPatient = {
      id: patients.length + 1,
      name,
      email,
      doctor: doctor.name,
      treatment
    };

    const updatedPatients = [...patients, newPatient];
    setPatients(updatedPatients);
    localStorage.setItem("patients", JSON.stringify(updatedPatients));

    // Reset form
    setName(""); setEmail(""); setDoctorId(""); setTreatment("");
  };

  return (
    <div className="container">
      <h3>Add Patient</h3>
      <form onSubmit={handleAddPatient}>
        <input type="text" placeholder="Patient Name" value={name} onChange={e=>setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <select value={doctorId} onChange={e=>setDoctorId(e.target.value)} required>
          <option value="">Select Doctor</option>
          {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
        </select>
        <input type="text" placeholder="Treatment" value={treatment} onChange={e=>setTreatment(e.target.value)} required />
        <button type="submit">Add Patient</button>
      </form>

      <h3 className="mt-4">Patients List</h3>
      <table className="table table-striped table-hover text-dark bg-light rounded">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Doctor</th><th>Treatment</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.doctor}</td>
              <td>{p.treatment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Patients;