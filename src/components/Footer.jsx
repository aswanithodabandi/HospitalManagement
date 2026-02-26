const Footer = () => {
  return (
    <footer className="footer-section text-light pt-4">
      <div className="container">
        <div className="row">

          {/* Hospital Info */}
          <div className="col-md-4 mb-3">
            <h5>🏥 CityCare Hospital</h5>
            <p>
              Providing quality healthcare with advanced medical technology
              and expert doctors.
            </p>
          </div>

          {/* Contact Details */}
          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>
            <p><i className="bi bi-telephone-fill me-2"></i>+91 98765 43210</p>
            <p><i className="bi bi-envelope-fill me-2"></i>info@citycare.com</p>
            <p><i className="bi bi-geo-alt-fill me-2"></i>
              123 Main Road, Hyderabad, India
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <p>Home</p>
            <p>Doctors</p>
            <p>Appointments</p>
            <p>Contact</p>
          </div>

        </div>

        <hr />

        <div className="text-center pb-3">
          © 2026 CityCare Hospital | All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;