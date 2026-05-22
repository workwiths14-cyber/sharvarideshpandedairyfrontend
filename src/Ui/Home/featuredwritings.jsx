import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
} from "lucide-react";

function Featured() {

  const navigate =
    useNavigate();

  const [featuredPosts,
    setFeaturedPosts] =
    useState([]);

  // ================= IMAGE URL =================

  const getImageUrl = (
    image
  ) => {

    if (!image) {

      return "https://via.placeholder.com/600x400";
    }

    if (
      image.startsWith("http")
    ) {

      return image;
    }

    return `http://localhost:5000/${image}`;
  };

  // ================= FETCH DATA =================

  const fetchFeaturedPosts =
    async () => {

      try {

        const articleRes =
          await axios.get(
            "http://localhost:5000/api/article/all-articles"
          );

        const thoughtRes =
          await axios.get(
            "http://localhost:5000/api/thought"
          );

        const poemRes =
          await axios.get(
            "http://localhost:5000/api/poem"
          );

        // ARTICLES

        const articles =
          articleRes.data.articles.map(
            (item) => ({
              ...item,
              type: "Articles",
            })
          );

        // THOUGHTS

        const thoughts =
          thoughtRes.data.map(
            (item) => ({
              ...item,
              type: "Thoughts",
            })
          );

        // POEMS

        const poems =
          poemRes.data.map(
            (item) => ({
              ...item,
              type: "Poems",
            })
          );

        // MERGE

        const allPosts = [
          ...articles,
          ...thoughts,
          ...poems,
        ];

        // SORT

        const sortedPosts =
          allPosts.sort(
            (a, b) =>
              new Date(
                b.createdAt
              ) -
              new Date(
                a.createdAt
              )
          );

        setFeaturedPosts(
          sortedPosts.slice(0, 3)
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchFeaturedPosts();

  }, []);

  // ================= READ MORE =================

  const handleReadMore = (
    post
  ) => {

    if (
      post.type === "Articles"
    ) {

      navigate(
        `/article/${post._id}`
      );
    }

    if (
      post.type === "Thoughts"
    ) {

      navigate(
        `/thought/${post._id}`
      );
    }

    if (
      post.type === "Poems"
    ) {

      navigate(
        `/poem/${post._id}`
      );
    }
  };

  return (

    <section
      className="featured-section"
    >

      {/* TOP */}

      <div className="container text-center mb-5">

        <p className="featured-small">
          LATEST WRITINGS
        </p>

        <h2 className="featured-title">
          Featured Writings
        </h2>

        <p className="featured-desc">
          A collection of thoughts,
          poems and meaningful
          stories crafted with
          emotions and imagination.
        </p>

      </div>

      {/* CARDS */}

      <div className="container">

        <div className="row g-4">

          {featuredPosts.length >
          0 ? (

            featuredPosts.map(
              (
                post,
                index
              ) => (

                <div
                  className="col-lg-4"
                  key={
                    post._id
                  }
                >

                  <div className="featured-card">

                    {/* IMAGE */}

                    <div className="img-box">

                      <img
                        src={getImageUrl(
                          post.image
                        )}
                        className="featured-img"
                        alt={
                          post.title
                        }
                      />

                      {/* BADGE */}

                      <span
                        className={`featured-badge ${
                          index ===
                          0
                            ? "dark-badge"
                            : "light-badge"
                        }`}
                      >

                        NEW

                      </span>

                    </div>

                    {/* CONTENT */}

                    <div className="card-content">

                      <p className="card-type">

                        {
                          post.type
                        }

                      </p>

                      <h3 className="card-title">

                        {
                          post.title
                        }

                      </h3>

                      <p className="card-desc">

                        {post.excerpt?.slice(
                          0,
                          110
                        )}

                        {post
                          .excerpt
                          ?.length >
                          110 &&
                          "..."}

                      </p>

                      <button
                        onClick={() =>
                          handleReadMore(
                            post
                          )
                        }
                        className="read-btn"
                      >

                        Read More

                        <ArrowRight
                          size={
                            18
                          }
                        />

                      </button>

                    </div>

                  </div>

                </div>
              )
            )
          ) : (

            <div className="empty-box">

              <h4>
                No Featured
                Posts Found 😔
              </h4>

            </div>
          )}

        </div>

      </div>

      {/* CSS */}

      <style>{`

        .featured-section{
          padding:100px 0;
          background:#f8f1e7;
          overflow:hidden;
        }

        .featured-small{
          letter-spacing:4px;
          font-size:12px;
          color:#777;
          margin-bottom:15px;
        }

        .featured-title{
          font-size:60px;
          font-weight:700;
          color:#111;
          margin-bottom:18px;
          font-family:
            "Playfair Display",
            serif;
        }

        .featured-desc{
          max-width:700px;
          margin:auto;
          color:#666;
          font-size:17px;
          line-height:1.9;
        }

        .featured-card{
          background:#fff;
          border-radius:30px;
          overflow:hidden;
          height:100%;
          transition:0.4s;
          box-shadow:
            0 10px 35px rgba(0,0,0,0.05);
        }

        .featured-card:hover{
          transform:
            translateY(-8px);
          box-shadow:
            0 18px 40px rgba(0,0,0,0.08);
        }

        .img-box{
          position:relative;
          overflow:hidden;
        }

        .featured-img{
          width:100%;
          height:280px;
          object-fit:cover;
          transition:0.5s;
        }

        .featured-card:hover .featured-img{
          transform:scale(1.06);
        }

        .featured-badge{
          position:absolute;
          top:18px;
          left:18px;
          padding:8px 18px;
          border-radius:50px;
          font-size:11px;
          letter-spacing:1px;
          font-weight:600;
        }

        .dark-badge{
          background:#111;
          color:#fff;
        }

        .light-badge{
          background:#fff;
          color:#111;
        }

        .card-content{
          padding:30px;
        }

        .card-type{
          letter-spacing:3px;
          font-size:12px;
          color:#888;
          margin-bottom:14px;
        }

        .card-title{
          font-size:30px;
          line-height:1.4;
          margin-bottom:18px;
          color:#111;
          font-family:
            "Playfair Display",
            serif;
        }

        .card-desc{
          color:#666;
          line-height:1.9;
          font-size:15px;
          margin-bottom:25px;
        }

        .read-btn{
          border:none;
          background:#111;
          color:#fff;
          padding:14px 26px;
          border-radius:50px;
          display:inline-flex;
          align-items:center;
          gap:10px;
          transition:0.3s;
          font-size:14px;
          font-weight:600;
        }

        .read-btn:hover{
          transform:
            translateY(-2px);
          gap:14px;
        }

        .empty-box{
          background:#fff;
          padding:80px 20px;
          border-radius:28px;
          text-align:center;
        }

        @media(max-width:992px){

          .featured-title{
            font-size:48px;
          }

        }

        @media(max-width:768px){

          .featured-section{
            padding:70px 0;
          }

          .featured-title{
            font-size:38px;
          }

          .featured-desc{
            font-size:15px;
            padding:0 10px;
          }

          .featured-card{
            border-radius:24px;
          }

          .featured-img{
            height:240px;
          }

          .card-content{
            padding:22px;
          }

          .card-title{
            font-size:24px;
          }

          .card-desc{
            font-size:14px;
          }

          .read-btn{
            width:100%;
            justify-content:center;
          }

        }

      `}</style>

    </section>
  );
}

export default Featured;