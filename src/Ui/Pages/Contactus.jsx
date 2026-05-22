import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();
  return (
    <div className="container py-5">
      {/* BACK BUTTON */}
      <div className="mb-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-dark rounded-pill px-4"
          style={{ fontSize: "14px", letterSpacing: "1px" }}
        >
          ← Back
        </button>
      </div>

      {/* TITLE */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Sharvari Deshpande</h1>
        <h5 className="text-muted mt-2">LET'S CONNECT</h5>
      </div>

      {/* DESCRIPTION */}
      <div className="text-center mb-5 px-md-5">
        <p className="lead">
          Have something to say or want to share your thoughts? I would love to
          hear from you.
        </p>

        <p className="text-muted mb-2">Sharvaris_Diary | @Sharvari Deshpande</p>

        <p className="text-secondary">
          Let's create a world with more thoughts, words and meaning.
        </p>
      </div>

      {/* FORM CARD */}
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 p-4 rounded-4">
            <form>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <textarea
                rows="5"
                className="form-control mb-3"
                placeholder="Your Message"
              ></textarea>

              <button className="btn btn-dark w-100 py-2 rounded-pill">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FOOTER QUOTE */}
      <div className="text-center mt-5">
        <p className="fst-italic text-muted">
          "Words create worlds. Let's build beautiful ones together."
        </p>
      </div>
    </div>
  );
};

export default Contact;
