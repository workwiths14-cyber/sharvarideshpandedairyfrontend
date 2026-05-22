import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

const PoemPost = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const [post, setPost] =
    useState(null);

  const [relatedPoems,
    setRelatedPoems] =
    useState([]);

  // ================= FETCH SINGLE POEM =================

  const fetchPost = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/poem/${id}`
      );

      setPost(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // ================= FETCH RELATED POEMS =================

  const fetchRelatedPoems =
    async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/poem"
        );

        setRelatedPoems(res.data);

      } catch (error) {

        console.log(error);

      }
    };

  useEffect(() => {

    fetchPost();

    fetchRelatedPoems();

  }, [id]);

  // ================= LOADING =================

  if (!post) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "30px",
          fontWeight: "bold",
          background: "#f8f1e7",
          fontFamily: "Georgia, serif",
        }}
      >
        Loading...
      </div>

    );
  }

  return (

    <div
      style={{
        background: "#f8f1e7",
        minHeight: "100vh",
        fontFamily: "Georgia, serif",
        color: "#1a1a1a",
      }}
    >

      {/* HERO SECTION */}

      <div className="hero-section">

        <div className="container">

          {/* BACK BUTTON */}

          <button
            onClick={() => navigate(-1)}
            className="back-btn"
          >
            ← Back
          </button>

          {/* HERO CONTENT */}

          <div className="hero-content text-center">

            <span className="category-badge">

              {post.category}

            </span>

            <h1 className="hero-title">

              {post.title}

            </h1>

            <p className="hero-subtitle">

              Poems that whisper
              softly to the soul
              and stay forever.

            </p>

          </div>

        </div>

      </div>

      {/* MAIN SECTION */}

      <div className="container pb-5">

        <div className="row">

          {/* LEFT SIDE */}

          <div className="col-lg-8">

            <div className="post-card">

              {/* FEATURE IMAGE */}

              <div className="img-box">

                <img
                 src={`http://localhost:5000/${post.image}`}
                  alt={post.title}
                  className="post-img"
                />

              </div>

              {/* CONTENT */}

              <div className="content-box">

                <p className="date-text">

                  {new Date(
                    post.createdAt
                  ).toDateString()}

                </p>

                <p className="content-text">

                  {post.content}

                </p>

              </div>

              {/* SHARE */}

              <div className="share-box">

                <span className="share-title">

                  SHARE THIS POEM

                </span>

                <div className="share-buttons">

                  <button className="share-btn">
                    📸
                  </button>

                  <button className="share-btn">
                    𝕏
                  </button>

                  <button className="share-btn">
                    🔗
                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-4 mt-5 mt-lg-0">

            {/* CATEGORY */}

            <div className="sidebar-card">

              <h5 className="sidebar-heading">
                CATEGORY
              </h5>

              <button className="category-btn">

                {post.category}

              </button>

            </div>

            {/* RELATED POEMS */}

            <div className="sidebar-card">

              <h5 className="sidebar-heading">
                YOU MIGHT ALSO LIKE
              </h5>

              {relatedPoems
                .filter(
                  (item) =>
                    item._id !== post._id
                )
                .slice(0, 5)
                .map((item) => (

                  <div
                    key={item._id}
                    className="related-post"
                    onClick={() =>
                      navigate(
                        `/poem/${item._id}`
                      )
                    }
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                      className="related-img"
                    />

                    <div>

                      <p className="related-title">

                        {item.title}

                      </p>

                      <small className="related-category">

                        {item.category}

                      </small>

                    </div>

                  </div>

                ))}

            </div>

          </div>

        </div>

      </div>

      {/* CSS */}

      <style>{`

        .hero-section{
          padding:40px 0 70px;
        }

        .back-btn{
          border:1px solid #111;
          background:transparent;
          padding:10px 24px;
          border-radius:50px;
          font-size:14px;
          letter-spacing:1px;
          transition:0.3s;
          margin-bottom:60px;
        }

        .back-btn:hover{
          background:#111;
          color:#fff;
        }

        .hero-content{
          max-width:900px;
          margin:auto;
        }

        .category-badge{
          display:inline-block;
          background:#111;
          color:#fff;
          padding:8px 18px;
          border-radius:50px;
          font-size:12px;
          letter-spacing:1px;
          margin-bottom:25px;
        }

        .hero-title{
          font-size:68px;
          line-height:1.2;
          margin-bottom:20px;
          font-family:
            "Playfair Display",
            serif;
          color:#111;
        }

        .hero-subtitle{
          color:#666;
          font-size:18px;
          line-height:1.8;
        }

        .post-card{
          background:#fff;
          border-radius:30px;
          overflow:hidden;
          box-shadow:
            0 10px 35px rgba(0,0,0,0.06);
        }

        .img-box{
          overflow:hidden;
        }

        .post-img{
          width:100%;
          height:500px;
          object-fit:cover;
          transition:0.4s;
        }

        .post-card:hover .post-img{
          transform:scale(1.03);
        }

        .content-box{
          padding:45px;
        }

        .date-text{
          color:#888;
          margin-bottom:25px;
          font-size:14px;
          letter-spacing:1px;
        }

        .content-text{
          font-size:19px;
          line-height:2.2;
          color:#333;
          white-space:pre-line;
        }

        .share-box{
          border-top:1px solid #eee;
          padding:30px 40px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:20px;
        }

        .share-title{
          letter-spacing:2px;
          font-size:13px;
          font-weight:700;
        }

        .share-buttons{
          display:flex;
          gap:12px;
        }

        .share-btn{
          border:none;
          width:48px;
          height:48px;
          border-radius:50%;
          background:#f3f3f3;
          font-size:18px;
          transition:0.3s;
        }

        .share-btn:hover{
          background:#111;
          color:#fff;
        }

        .sidebar-card{
          background:#fff;
          padding:30px;
          border-radius:28px;
          margin-bottom:30px;
          box-shadow:
            0 10px 35px rgba(0,0,0,0.05);
        }

        .sidebar-heading{
          letter-spacing:2px;
          font-size:13px;
          margin-bottom:25px;
          font-weight:700;
        }

        .category-btn{
          border:none;
          background:#111;
          color:#fff;
          padding:12px 24px;
          border-radius:50px;
          font-size:14px;
        }

        .related-post{
          display:flex;
          gap:15px;
          align-items:center;
          margin-bottom:22px;
          cursor:pointer;
          transition:0.3s;
        }

        .related-post:hover{
          transform:translateX(4px);
        }

        .related-img{
          width:85px;
          height:85px;
          object-fit:cover;
          border-radius:16px;
        }

        .related-title{
          font-size:15px;
          font-weight:700;
          margin-bottom:5px;
          line-height:1.5;
        }

        .related-category{
          color:#777;
          font-size:12px;
        }

        /* MOBILE */

        @media(max-width:992px){

          .hero-title{
            font-size:52px;
          }

        }

        @media(max-width:768px){

          .hero-section{
            padding:25px 0 45px;
          }

          .back-btn{
            width:100%;
            margin-bottom:40px;
          }

          .hero-title{
            font-size:38px;
          }

          .hero-subtitle{
            font-size:15px;
          }

          .post-card{
            border-radius:24px;
          }

          .post-img{
            height:260px;
          }

          .content-box{
            padding:22px;
          }

          .content-text{
            font-size:16px;
            line-height:2;
          }

          .share-box{
            padding:22px;
            justify-content:center;
          }

          .sidebar-card{
            padding:22px;
            border-radius:24px;
          }

          .related-img{
            width:70px;
            height:70px;
          }

        }

      `}</style>

    </div>

  );
};

export default PoemPost;