import React, { useEffect, useState } from "react";
import axios from "axios";
const API_URL = process.env.REACT_APP_API_URL;

function About() {

  const [homeData, setHomeData] =
    useState({});

  // ================= FETCH DATA =================

  const fetchHomeData = async () => {

    try {

      const res = await axios.get(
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

    <section className="about-section">

      <div className="container">

        <div className="row align-items-center g-5">

          {/* LEFT IMAGE */}

          <div className="col-lg-6">

            <div className="about-img-wrapper">

              <img
                src={`${API_URL}/uploads/${homeData?.aboutImage}`}
                alt="about"
                className="about-img"
              />

              {/* SMALL FLOAT CARD */}

              <div className="floating-card">

                <h5>
                  Creative Writer ✨
                </h5>

                <p>
                  Turning emotions into words
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="col-lg-6">

            <div className="about-content">

              <p className="small-heading">

                {homeData?.aboutHeading}

              </p>

              <h2 className="about-title">

                Hi, I'm{" "}

                <span>
                  {homeData?.aboutName}
                </span>

              </h2>

              <p className="about-desc">

                {homeData?.aboutDesc}

              </p>

              <div className="about-buttons">

                <button className="main-btn">

                  KNOW MORE →

                </button>

                <button className="outline-btn">

                  READ ARTICLES

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* CSS */}

      <style>{`

        .about-section{
          padding:100px 0;
          background:#f8f1e7;
          overflow:hidden;
        }

        .about-img-wrapper{
          position:relative;
        }

        .about-img{
          width:100%;
          height:650px;
          object-fit:cover;
          border-radius:32px;
          box-shadow:
            0 15px 40px rgba(0,0,0,0.08);
          transition:0.4s;
        }

        .about-img:hover{
          transform:scale(1.02);
        }

        .floating-card{
          position:absolute;
          bottom:30px;
          right:-20px;
          background:#fff;
          padding:22px 28px;
          border-radius:24px;
          box-shadow:
            0 10px 30px rgba(0,0,0,0.08);
          max-width:260px;
        }

        .floating-card h5{
          margin-bottom:8px;
          font-weight:700;
          color:#111;
        }

        .floating-card p{
          margin:0;
          color:#666;
          font-size:14px;
          line-height:1.7;
        }

        .about-content{
          padding-left:20px;
        }

        .small-heading{
          letter-spacing:4px;
          font-size:12px;
          color:#777;
          margin-bottom:18px;
          text-transform:uppercase;
          font-weight:700;
        }

        .about-title{
          font-size:68px;
          line-height:1.2;
          margin-bottom:25px;
          font-family:
            "Playfair Display",
            serif;
          color:#111;
        }

        .about-title span{
          color:#000;
          position:relative;
        }

        .about-desc{
          color:#666;
          font-size:17px;
          line-height:2;
          margin-bottom:35px;
          max-width:600px;
        }

        .about-buttons{
          display:flex;
          gap:16px;
          flex-wrap:wrap;
        }

        .main-btn{
          border:none;
          background:#111;
          color:#fff;
          padding:16px 34px;
          border-radius:50px;
          font-size:14px;
          letter-spacing:1px;
          transition:0.3s;
        }

        .main-btn:hover{
          transform:translateY(-3px);
        }

        .outline-btn{
          border:1px solid #111;
          background:transparent;
          color:#111;
          padding:16px 34px;
          border-radius:50px;
          font-size:14px;
          letter-spacing:1px;
          transition:0.3s;
        }

        .outline-btn:hover{
          background:#111;
          color:#fff;
        }

        /* MOBILE */

        @media(max-width:992px){

          .about-content{
            padding-left:0;
            text-align:center;
          }

          .about-title{
            font-size:52px;
          }

          .about-buttons{
            justify-content:center;
          }

          .floating-card{
            right:20px;
          }

        }

        @media(max-width:768px){

          .about-section{
            padding:70px 0;
          }

          .about-img{
            height:420px;
            border-radius:24px;
          }

          .about-title{
            font-size:40px;
          }

          .about-desc{
            font-size:15px;
          }

          .floating-card{
            position:static;
            margin-top:20px;
            max-width:100%;
          }

          .main-btn,
          .outline-btn{
            width:100%;
          }

        }

      `}</style>

    </section>
  );
}

export default About;