import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "../../img/hero.jpg";

const Navbar = () => {
  const navItems = [
    { name: "HOME", path: "/" },
    { name: "THOUGHTS", path: "/thoughts" },
    { name: "POEMS", path: "/poems" },
    { name: "ARTICLES", path: "/articles" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  // ================= TEXT CHANGE =================

  const texts = [
    "Sharvari Deshpande",
    "Sharvaris_Diary",
  ];

  const [currentText, setCurrentText] =
    useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(
        (prev) => (prev + 1) % texts.length
      );
    }, 2500);

    return () =>
      clearInterval(interval);
  }, []);

  return (
    <div
      className="text-white"
      style={{
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* NAVBAR */}

      <nav className="navbar navbar-expand-md px-3 px-md-5 py-3">

        {/* BRAND */}

        <div
          className="navbar-brand text-warning fw-bold"
          style={{
            fontSize: "18px",
            letterSpacing: "2px",
          }}
        >
          Sharvari Deshpande
        </div>

        {/* TOGGLER */}

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          ☰
        </button>

        {/* MENU */}

        <div
          className="collapse navbar-collapse"
          id="navMenu"
        >
          <ul className="navbar-nav ms-auto text-uppercase gap-2 gap-md-4 align-items-md-center small-menu">

            {navItems.map((item) => (
              <li
                key={item.name}
                className="nav-item"
              >
                <Link
                  className="nav-link custom-link"
                  to={item.path}
                >
                  {item.name}
                </Link>
              </li>
            ))}

            {/* DASHBOARD BUTTON */}

            <li className="nav-item">

              <Link
                to="/dashboard"
                className="dashboard-btn text-decoration-none"
              >
                Dashboard
              </Link>

            </li>

          </ul>
        </div>
      </nav>

      {/* HERO */}

      <div
        className="d-flex flex-column justify-content-center align-items-center text-center px-3"
        style={{ height: "80vh" }}
      >

        {/* ANIMATED TITLE */}

        <h1 className="fw-bold hero-title animated-text">

          {texts[currentText]}

        </h1>

        <p className="text-uppercase tracking">
          WHERE THOUGHTS TURN INTO WORDS
        </p>

        <p className="text-light fst-italic mb-1">
          Thoughts. Poems. Articles.
        </p>

        <p className="text-light fst-italic mb-4">
          A space where feelings find their voice.
        </p>

        <button className="btn btn-warning px-4 py-2 text-uppercase rounded-0 hero-btn">

          Read My Writings

        </button>

      </div>

      {/* CSS */}

      <style>{`

        .small-menu .nav-link {
          font-size: 11px;
          letter-spacing: 2px;
          transition: 0.3s;
        }

        .custom-link {
          color: white !important;
          transition: 0.3s;
        }

        .custom-link:hover {
          color: #ffc107 !important;
          transform: translateY(-2px);
        }

        /* DASHBOARD BUTTON */

        .dashboard-btn {
          background: #ffc107;
          color: black;
          padding: 10px 22px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: bold;
          letter-spacing: 1px;
          transition: 0.3s;
          display: inline-block;
        }

        .dashboard-btn:hover {
          background: white;
          transform: translateY(-2px);
          color: black;
        }

        /* HERO TITLE */

        .hero-title {
          font-size: 55px;
          letter-spacing: 3px;
        }

        /* ANIMATION */

        .animated-text {
          animation: fadeZoom 2.5s ease-in-out infinite;
          color: #fff;
          text-shadow:
            0 0 15px rgba(255,193,7,0.6),
            0 0 30px rgba(255,193,7,0.3);
        }

        @keyframes fadeZoom {

          0%{
            opacity:0;
            transform:translateY(20px)
              scale(0.9);
          }

          20%{
            opacity:1;
            transform:translateY(0)
              scale(1);
          }

          80%{
            opacity:1;
            transform:translateY(0)
              scale(1);
          }

          100%{
            opacity:0;
            transform:translateY(-20px)
              scale(1.1);
          }
        }

        .hero-btn {
          transition: 0.3s;
        }

        .hero-btn:hover {
          background: #e0a800;
          transform: scale(1.05);
        }

        .tracking {
          letter-spacing: 3px;
          font-size: 13px;
        }

        @media (max-width: 768px) {

          .hero-title {
            font-size: 32px;
          }

          .dashboard-btn {
            margin-top: 10px;
          }

          .animated-text{
            line-height:1.4;
          }
        }

      `}</style>
    </div>
  );
};

export default Navbar;