import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";


import { useNavigate } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";
const API_URL = process.env.REACT_APP_API_URL;

const Aboutme = () => {
  

  const navigate = useNavigate();

  const [homeData, setHomeData] =
    useState({});

  // ================= FETCH DATA =================

  const fetchHomeData = async () => {

    try {

      const res =
  await axios.get(
    `${API_URL}/api/home/get-home`
  );

      setHomeData(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchHomeData();

  }, []);

  return (

    <div
      className="container py-5"
      style={{
        fontFamily: "Georgia, serif",
      }}
    >

      {/* BACK BUTTON */}

      <div className="mb-4">

        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-dark rounded-pill px-4"
          style={{
            fontSize: "14px",
            letterSpacing: "1px",
          }}
        >
          ← Back
        </button>

      </div>

      {/* ABOUT */}

      <div className="text-center mb-5">

        <h6
          style={{
            letterSpacing: "3px",
            color: "#444",
          }}
        >
          ABOUT ME
        </h6>

      </div>

      {/* PROFILE */}

      <div className="row align-items-center mb-5">

        {/* IMAGE */}

        <div className="col-md-5 text-center mb-4 mb-md-0">

          <img
            src={`${API_URL}/uploads/${homeData?.aboutImage}`}
            alt="profile"
            className="img-fluid shadow-sm"
            style={{
              maxWidth: "320px",
              borderRadius: "12px",
              width: "100%",
              objectFit: "cover",
            }}
          />

        </div>

        {/* CONTENT */}

        <div className="col-md-7">

          <h2 className="mb-3">

            Hi, I'm{" "}

            {homeData?.aboutName}

          </h2>

          <p>

            {homeData?.aboutDescription}

          </p>

          <p>
            I believe in the power of words
            to heal, to inspire and to
            connect.
          </p>

          <p>
            Thank you for being here.
          </p>

          <p className="fst-italic mt-4">

            — {homeData?.aboutName}

          </p>

        </div>

      </div>

      {/* TOPICS */}

      <div className="text-center border-top pt-5">

        <h6
          className="mb-4"
          style={{
            letterSpacing: "2px",
          }}
        >
          WHAT I WRITE ABOUT
        </h6>

        <div className="row g-4 justify-content-center">

          {/* EMOTIONS */}

          <div className="col-md-4 text-center">

            <div className="p-4">

              <i className="fa-solid fa-heart fa-2x text-danger mb-3"></i>

              <h6 className="fw-bold">
                EMOTIONS
              </h6>

              <p className="text-muted small">
                Feelings, memories and deep reflections
              </p>

            </div>

          </div>

          {/* LIFE */}

          <div className="col-md-4 text-center">

            <div className="p-4">

              <i className="fa-solid fa-leaf fa-2x text-success mb-3"></i>

              <h6 className="fw-bold">
                LIFE
              </h6>

              <p className="text-muted small">
                Experiences, growth and everyday moments
              </p>

            </div>

          </div>

          {/* SOCIETY */}

          <div className="col-md-4 text-center">

            <div className="p-4">

              <i className="fa-solid fa-comments fa-2x text-primary mb-3"></i>

              <h6 className="fw-bold">
                SOCIETY
              </h6>

              <p className="text-muted small">
                Thoughts on people, culture and world
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Aboutme;