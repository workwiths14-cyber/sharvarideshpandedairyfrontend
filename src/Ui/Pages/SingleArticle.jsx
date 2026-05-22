import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

const SingleArticle = () => {

  const getImageUrl = (image) => {
  if (!image) {
    return "https://via.placeholder.com/400x300";
  }

  if (image.startsWith("http")) {
    return image;
  }

  return `http://localhost:5000/${image}`;
};

  const navigate = useNavigate();

  const { id } = useParams();

  const [article, setArticle] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [relatedArticles,
    setRelatedArticles] =
    useState([]);

  // ================= FETCH SINGLE ARTICLE =================

  const fetchArticle = async () => {

    try {

      const res = await axios.get(
        `http://localhost:5000/api/article/${id}`
      );

      setArticle(res.data.article);

    } catch (error) {

      console.log(error);

      setArticle(null);

    } finally {

      setLoading(false);
    }
  };

  // ================= FETCH RELATED ARTICLES =================

  const fetchRelatedArticles =
    async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/article/all-articles"
        );

        setRelatedArticles(
          res.data.articles
        );

      } catch (error) {

        console.log(error);

      }
    };

  useEffect(() => {

    fetchArticle();

    fetchRelatedArticles();

  }, [id]);

  // ================= LOADING =================

  if (loading) {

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

  // ================= ARTICLE NOT FOUND =================

  if (!article) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "20px",
          fontSize: "30px",
          fontWeight: "bold",
          background: "#f8f1e7",
          fontFamily: "Georgia, serif",
        }}
      >

        <p>Article Not Found 😔</p>

        <button
          onClick={() => navigate(-1)}
          style={{
            border: "none",
            background: "#111",
            color: "#fff",
            padding: "12px 28px",
            borderRadius: "50px",
            fontSize: "14px",
          }}
        >
          Go Back
        </button>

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

              {article.category}

            </span>

            <h1 className="hero-title">

              {article.title}

            </h1>

            <p className="hero-subtitle">

              Deep thoughts and
              meaningful words that
              stay with you forever.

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
  src={getImageUrl(article.image)}
  alt={article.title}
  className="post-img"
/>

              </div>

              {/* CONTENT */}

              <div className="content-box">

                {/* DATE */}

                <p className="date-text">

                  {new Date(
                    article.createdAt
                  ).toDateString()}

                </p>

                {/* ARTICLE CONTENT */}

                <p className="content-text">

                  {article.content}

                </p>

              </div>

              {/* SHARE */}

              <div className="share-box">

                <span className="share-title">

                  SHARE THIS ARTICLE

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

                {article.category}

              </button>

            </div>

            {/* RELATED ARTICLES */}

            <div className="sidebar-card">

              <h5 className="sidebar-heading">
                YOU MIGHT ALSO LIKE
              </h5>

              {relatedArticles
                .filter(
                  (item) =>
                    item._id !== article._id
                )
                .slice(0, 5)
                .map((item) => (

                  <div
                    key={item._id}
                    className="related-post"
                    onClick={() =>
                      navigate(
                        `/article/${item._id}`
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

export default SingleArticle;