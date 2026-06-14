import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;

const Articles = () => {


  const getImageUrl = (image) => {
  if (!image) {
    return "https://via.placeholder.com/400x300";
  }

  if (image.startsWith("http")) {
    return image;
  }

  return `${API_URL}/${image}`;
};

  const navigate = useNavigate();

  const [posts, setPosts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);



  // ================= FETCH ARTICLES =================

  const fetchArticles = async () => {

    try {

      const res = await axios.get(
  `${API_URL}/api/article/all-articles`
);
      setPosts(res.data.articles);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchArticles();

  }, []);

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

  return (

    <div
      style={{
        background: "#f8f1e7",
        minHeight: "100vh",
        fontFamily: "Georgia, serif",
      }}
    >

      {/* HERO */}

      <div className="hero-section">

        <div className="container">

          {/* BACK BUTTON */}

          <button
            onClick={() => navigate(-1)}
            className="back-btn"
          >
            ← Back
          </button>

          {/* TITLE */}

          <div className="text-center hero-content">

            <p className="hero-small">
              ARTICLES & STORIES
            </p>

            <h1 className="hero-title">
              All Articles
            </h1>

            <p className="hero-desc">
              Deep thoughts, meaningful
              writings and beautiful
              stories crafted with words.
            </p>

          </div>

        </div>

      </div>

      {/* MAIN SECTION */}

      <div className="container pb-5">

        <div className="row">

          {/* LEFT SIDE */}

          <div className="col-lg-8">

            {posts.length > 0 ? (

              posts.map((post) => (

                <div
                  key={post._id}
                  className="thought-card overflow-hidden"
                >

                  {/* IMAGE */}

                  <div className="position-relative">

                    <img
                      src={getImageUrl(post.image)}
                      alt={post.title}
                      className="thought-img"
                    />

                    {/* CATEGORY */}

                    <div className="category-badge">

                      {post.category}

                    </div>

                  </div>

                  {/* CONTENT */}

                  <div className="card-content">

                    <div className="date-text">

                      {new Date(
                        post.createdAt
                      ).toDateString()}

                    </div>

                    <h2 className="thought-title">

                      {post.title}

                    </h2>

                    <p className="thought-excerpt">

                      {post.excerpt?.slice(
                        0,
                        170
                      )}...

                    </p>

                    <button
                      onClick={() =>
                        navigate(
                          `/article/${post._id}`
                        )
                      }
                      className="read-btn"
                    >
                      Read Full Article →
                    </button>

                  </div>

                </div>

              ))

            ) : (

              <div className="empty-box">

                <h3>
                  No Articles Found 😔
                </h3>

              </div>

            )}

          </div>

          {/* RIGHT SIDEBAR */}

          <div className="col-lg-4 mt-5 mt-lg-0">

            {/* SEARCH */}

            <div className="sidebar-box mb-4">

              <h5 className="sidebar-title">

                SEARCH

              </h5>

              <div className="input-group">

                <input
                  type="text"
                  placeholder="Search articles..."
                  className="form-control search-input"
                />

                <button
                  className="search-btn"
                >
                  🔍
                </button>

              </div>

            </div>

            {/* RECENT POSTS */}

            <div className="sidebar-box">

              <h5 className="sidebar-title">

                RECENT ARTICLES

              </h5>

              {posts
                .slice(0, 5)
                .map((post) => (

                  <div
                    key={post._id}
                    className="recent-post"
                    onClick={() =>
                      navigate(
                        `/article/${post._id}`
                      )
                    }
                  >

                    <img
  src={`http://localhost:5000/${post.image}`}
  alt={post.title}
  className="recent-img"
/>

                    <div>

                      <p className="recent-title">

                        {post.title}

                      </p>

                      <small className="recent-category">

                        {new Date(
                          post.createdAt
                        ).toDateString()}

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
          margin-top:10px;
        }

        .hero-small{
          letter-spacing:4px;
          font-size:12px;
          color:#777;
          margin-bottom:15px;
        }

        .hero-title{
          font-size:68px;
          font-weight:700;
          margin-bottom:15px;
          color:#111;
          font-family:
            "Playfair Display",
            serif;
        }

        .hero-desc{
          color:#666;
          font-size:17px;
          max-width:600px;
          margin:auto;
          line-height:1.8;
        }

        .thought-card{
          background:#fff;
          border-radius:28px;
          margin-bottom:30px;
          box-shadow:
            0 8px 30px rgba(0,0,0,0.06);
          transition:0.3s;
        }

        .thought-card:hover{
          transform:translateY(-5px);
        }

        .thought-img{
          width:100%;
          height:340px;
          object-fit:cover;
        }

        .category-badge{
          position:absolute;
          top:18px;
          left:18px;
          background:#111;
          color:#fff;
          padding:7px 16px;
          border-radius:50px;
          font-size:11px;
          letter-spacing:1px;
        }

        .card-content{
          padding:28px;
        }

        .date-text{
          color:#888;
          font-size:13px;
          margin-bottom:12px;
        }

        .thought-title{
          font-size:34px;
          margin-bottom:16px;
          font-family:
            "Playfair Display",
            serif;
          color:#111;
          line-height:1.3;
        }

        .thought-excerpt{
          color:#666;
          line-height:1.9;
          font-size:15px;
        }

        .read-btn{
          margin-top:18px;
          border:none;
          background:#111;
          color:#fff;
          padding:12px 28px;
          border-radius:50px;
          transition:0.3s;
          font-size:14px;
        }

        .read-btn:hover{
          transform:translateY(-2px);
        }

        .sidebar-box{
          background:#fff;
          padding:28px;
          border-radius:28px;
          box-shadow:
            0 8px 30px rgba(0,0,0,0.05);
          position:sticky;
          top:30px;
        }

        .sidebar-title{
          letter-spacing:3px;
          font-size:13px;
          margin-bottom:28px;
          font-weight:700;
        }

        .search-input{
          border-radius:50px 0 0 50px !important;
          padding:12px 18px;
          border-right:none;
          box-shadow:none !important;
        }

        .search-btn{
          border:none;
          background:#111;
          color:#fff;
          padding:0 22px;
          border-radius:0 50px 50px 0;
        }

        .recent-post{
          display:flex;
          align-items:center;
          gap:15px;
          margin-bottom:22px;
          cursor:pointer;
          transition:0.3s;
        }

        .recent-post:hover{
          transform:translateX(4px);
        }

        .recent-img{
          width:80px;
          height:80px;
          object-fit:cover;
          border-radius:14px;
        }

        .recent-title{
          margin-bottom:5px;
          font-size:14px;
          font-weight:700;
          color:#111;
          line-height:1.5;
        }

        .recent-category{
          color:#777;
          font-size:12px;
        }

        .empty-box{
          background:#fff;
          padding:80px 20px;
          border-radius:25px;
          text-align:center;
        }

        /* MOBILE */

        @media(max-width:992px){

          .hero-title{
            font-size:52px;
          }

          .sidebar-box{
            position:static;
          }

        }

        @media(max-width:768px){

          .hero-section{
            padding:25px 0 50px;
          }

          .back-btn{
            margin-bottom:40px;
            width:100%;
          }

          .hero-title{
            font-size:40px;
          }

          .hero-desc{
            font-size:15px;
            padding:0 10px;
          }

          .thought-card{
            border-radius:22px;
          }

          .thought-img{
            height:230px;
          }

          .card-content{
            padding:20px;
          }

          .thought-title{
            font-size:25px;
          }

          .thought-excerpt{
            font-size:14px;
          }

          .read-btn{
            width:100%;
          }

          .sidebar-box{
            padding:22px;
            border-radius:22px;
          }

          .recent-img{
            width:70px;
            height:70px;
          }

        }

      `}</style>

    </div>

  );
};

export default Articles;