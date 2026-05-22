import React from "react";
import {
  Feather,
  Heart,
  FileText,
  ArrowRight,
} from "lucide-react";

const ExploreCategories = () => {
  return (
    <section
      className="explore-section py-5"
    >
      {/* TOP */}

      <div className="container text-center mb-5">

        <p className="explore-small">
          DISCOVER YOUR SPACE
        </p>

        <h2 className="explore-title">
          Explore Categories
        </h2>

        <p className="explore-desc">
          Dive into thoughts, poems and
          meaningful writings crafted
          with emotions and imagination.
        </p>

      </div>

      {/* CARDS */}

      <div className="container">

        <div className="row g-4">

          {/* CARD 1 */}

          <div className="col-lg-4">

            <div className="category-card dark-card">

              <div className="icon-box">
                <Feather size={38} />
              </div>

              <h4>
                Thoughts
              </h4>

              <p>
                Reflections from everyday
                life, deep emotions and
                meaningful perspectives.
              </p>

              <button className="explore-btn">

                Explore

                <ArrowRight
                  size={18}
                />

              </button>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="col-lg-4">

            <div className="category-card light-card">

              <div className="icon-box">
                <Heart size={38} />
              </div>

              <h4>
                Poems
              </h4>

              <p>
                Feelings, untold stories and
                emotions written beautifully
                through poetic words.
              </p>

              <button className="explore-btn">

                Explore

                <ArrowRight
                  size={18}
                />

              </button>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="col-lg-4">

            <div className="category-card dark-card">

              <div className="icon-box">
                <FileText size={38} />
              </div>

              <h4>
                Articles
              </h4>

              <p>
                Ideas, opinions and insightful
                writings that leave a lasting
                impact on readers.
              </p>

              <button className="explore-btn">

                Explore

                <ArrowRight
                  size={18}
                />

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* CSS */}

      <style>{`

        .explore-section{
          background:#f8f1e7;
          overflow:hidden;
        }

        .explore-small{
          letter-spacing:4px;
          font-size:12px;
          color:#777;
          margin-bottom:14px;
        }

        .explore-title{
          font-size:60px;
          font-weight:700;
          color:#111;
          margin-bottom:18px;
          font-family:
            "Playfair Display",
            serif;
        }

        .explore-desc{
          max-width:700px;
          margin:auto;
          color:#666;
          font-size:17px;
          line-height:1.9;
        }

        .category-card{
          padding:55px 40px;
          border-radius:32px;
          text-align:center;
          height:100%;
          transition:0.4s;
          position:relative;
          overflow:hidden;
          cursor:pointer;
        }

        .category-card::before{
          content:"";
          position:absolute;
          width:180px;
          height:180px;
          border-radius:50%;
          top:-70px;
          right:-70px;
          background:
            rgba(255,255,255,0.05);
        }

        .category-card:hover{
          transform:
            translateY(-8px);
        }

        .dark-card{
          background:#111;
          color:#fff;
          box-shadow:
            0 12px 35px rgba(0,0,0,0.18);
        }

        .light-card{
          background:#fff;
          color:#111;
          box-shadow:
            0 12px 35px rgba(0,0,0,0.06);
        }

        .icon-box{
          width:85px;
          height:85px;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          margin:auto;
          margin-bottom:28px;
          background:
            rgba(255,255,255,0.08);
          backdrop-filter:blur(10px);
        }

        .light-card .icon-box{
          background:#f3f3f3;
        }

        .category-card h4{
          font-size:30px;
          margin-bottom:18px;
          font-family:
            "Playfair Display",
            serif;
        }

        .category-card p{
          line-height:1.9;
          font-size:15px;
          opacity:0.9;
          margin-bottom:28px;
        }

        .explore-btn{
          border:none;
          background:#fff;
          color:#111;
          padding:14px 28px;
          border-radius:50px;
          display:inline-flex;
          align-items:center;
          gap:10px;
          font-size:14px;
          font-weight:600;
          transition:0.3s;
        }

        .light-card .explore-btn{
          background:#111;
          color:#fff;
        }

        .explore-btn:hover{
          transform:
            translateY(-2px);
          gap:14px;
        }

        @media(max-width:992px){

          .explore-title{
            font-size:48px;
          }

        }

        @media(max-width:768px){

          .explore-section{
            padding:70px 0;
          }

          .explore-title{
            font-size:38px;
          }

          .explore-desc{
            font-size:15px;
            padding:0 10px;
          }

          .category-card{
            padding:40px 28px;
            border-radius:24px;
          }

          .category-card h4{
            font-size:26px;
          }

        }

      `}</style>

    </section>
  );
};

export default ExploreCategories;