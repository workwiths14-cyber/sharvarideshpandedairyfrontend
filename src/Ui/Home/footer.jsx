import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white pt-5 pb-4">
      <div className="container text-md-start text-center">
        
        <div className="row">

          {/* Left Section */}
          <div className="col-md-4 mb-4">
            <h2 className="fw-bold mb-3">Let's stay connected</h2>
            <p className="text-secondary">
              2026 Sharvari Deshpande <br />
              We feel connected — find me on socials or drop a message.
            </p>
          </div>

          {/* Middle Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-secondary text-decoration-none d-block mb-2">Home</a></li>
              <li><a href="#" className="text-secondary text-decoration-none d-block mb-2">Thoughts</a></li>
              <li><a href="#" className="text-secondary text-decoration-none d-block mb-2">Poems</a></li>
              <li><a href="#" className="text-secondary text-decoration-none d-block">Articles</a></li>
              <li><a href="#" className="text-secondary text-decoration-none d-block">About</a></li>
              <li><a href="#" className="text-secondary text-decoration-none d-block">Contact</a></li>
            </ul>
          </div>

          {/* Right Section */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-semibold mb-3">Connect</h5>

            <div className="d-flex justify-content-md-start justify-content-center gap-3 mb-3">
              <a href="#" className="btn btn-outline-light ">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="btn btn-outline-light ">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="mailto:your@email.com" className="btn btn-outline-light">
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>

            <p className="text-secondary small">
              Feel free to reach out anytime 💬
            </p>
          </div>

        </div>

        {/* Bottom Line */}
        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0 text-secondary small">
            © {new Date().getFullYear()} All Rights Reserved | Made with ❤️
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;