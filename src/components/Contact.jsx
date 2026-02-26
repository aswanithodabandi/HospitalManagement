import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save to localStorage (optional but professional)
    const existingMessages =
      JSON.parse(localStorage.getItem("contactMessages")) || [];

    localStorage.setItem(
      "contactMessages",
      JSON.stringify([...existingMessages, formData])
    );

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">📞 Contact Us</h2>

      <div className="row">
        {/* Contact Info */}
        <div className="col-md-6 mb-4">
          <div className="card p-4 shadow-sm h-100">
            <h4 className="mb-3 text-primary">Hospital Information</h4>
            <p><strong>🏥 City Care Multispeciality Hospital</strong></p>
            <p>📍 Sarojini Devi Road, Hyderabad</p>
            <p>📞 +91 9303753145</p>
            <p>📧 citycarehospital@gmail.com</p>
            <p>⏰ Mon–Sat: 9AM – 8PM</p>

            <hr />

            <div className="alert alert-danger mt-3">
              🚨 <strong>Emergency Helpline:</strong> +91 99999 88888 (24/7)
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-6 mb-4">
          <div className="card p-4 shadow-sm h-100">
            <h4 className="mb-3 text-primary">Send Us a Message</h4>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="form-control mb-3"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="form-control mb-3"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                className="form-control mb-3"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                className="form-control mb-3"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-5">
        <h4 className="text-center mb-3">📍 Our Location</h4>
        <div className="ratio ratio-16x9">
          <iframe
            src="https://www.google.com/maps?q=Hyderabad&output=embed"
            title="Hospital Location"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;