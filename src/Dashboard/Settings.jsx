import React, { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SettingsPage = () => {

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

  const [selectedMenu, setSelectedMenu] =
    useState("ARTICLES");

  const [posts, setPosts] = useState([]);

  const [loading, setLoading] = useState(false);

  // ================= FETCH DATA =================

  const fetchData = async () => {
    try {
      setLoading(true);

      let url = "";

      if (selectedMenu === "ARTICLES") {
        url =
          "http://localhost:5000/api/article/all-articles";
      }

      if (selectedMenu === "THOUGHTS") {
        url =
          "http://localhost:5000/api/thought";
      }

      if (selectedMenu === "POEMS") {
        url =
          "http://localhost:5000/api/poem";
      }

      const res = await axios.get(url);

      // ARTICLES RESPONSE
      if (selectedMenu === "ARTICLES") {
        setPosts(res.data.articles);
      }

      // THOUGHTS + POEMS RESPONSE
      else {
        setPosts(res.data);
      }

      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedMenu]);

  // ================= DELETE =================

  const deletePost = async (id) => {
    try {

      let url = "";

      if (selectedMenu === "ARTICLES") {
        url =
          `http://localhost:5000/api/article/delete/${id}`;
      }

      if (selectedMenu === "THOUGHTS") {
        url =
          `http://localhost:5000/api/thought/delete/${id}`;
      }

      if (selectedMenu === "POEMS") {
        url =
          `http://localhost:5000/api/poem/delete/${id}`;
      }

      await axios.delete(url);

      alert("Deleted Successfully");

      fetchData();

    } catch (error) {
      console.log(error);
    }
  };

  // ================= EDIT =================

  const editPost = (id) => {

    if (selectedMenu === "ARTICLES") {
      navigate(`/edit-article/${id}`);
    }

    if (selectedMenu === "THOUGHTS") {
      navigate(`/edit-thought/${id}`);
    }

    if (selectedMenu === "POEMS") {
      navigate(`/edit-poem/${id}`);
    }
  };

  return (
    <div className="settings-page">

      {/* TOP */}

      <div className="top-bar">

        <button
          onClick={() => navigate(-1)}
          className="back-btn"
        >
          ← Back
        </button>

        <div>
          <h1 className="page-title">
            Settings Panel
          </h1>

          <p className="page-subtitle">
            Manage your Thoughts, Poems &
            Articles
          </p>
        </div>
      </div>

      {/* FILTER */}

      <div className="filter-box">

        <select
          value={selectedMenu}
          onChange={(e) =>
            setSelectedMenu(e.target.value)
          }
          className="filter-select"
        >
          <option value="ARTICLES">
            ARTICLES
          </option>

          <option value="THOUGHTS">
            THOUGHTS
          </option>

          <option value="POEMS">
            POEMS
          </option>
        </select>

      </div>

      {/* CONTENT */}

      <div className="content-wrapper">

        {loading ? (
          <div className="empty-box">
            Loading...
          </div>
        ) : posts.length > 0 ? (
          posts.map((item) => (

            <div
              className="content-card"
              key={item._id}
            >

              {/* LEFT */}

              <div className="left-side">

               <img
  src={getImageUrl(item.image)}
  alt={item.title}
  className="content-img"
/>

                <div>

                  <h2 className="content-title">
                    {item.title}
                  </h2>

                  <p className="content-desc">

                    {selectedMenu} •{" "}

                    {new Date(
                      item.createdAt
                    ).toDateString()}

                  </p>

                  <span className="status active-status">
                    Published
                  </span>

                </div>
              </div>

              {/* RIGHT */}

              <div className="right-side">

                {/* EDIT */}

                <button
                  className="edit-btn"
                  onClick={() =>
                    editPost(item._id)
                  }
                >
                  <Pencil size={16} />
                  Edit
                </button>

                {/* DELETE */}

                <button
                  className="delete-btn"
                  onClick={() =>
                    deletePost(item._id)
                  }
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>
            </div>
          ))
        ) : (
          <div className="empty-box">

            <h2>
              No {selectedMenu} Found 😔
            </h2>

          </div>
        )}
      </div>

      {/* CSS */}

      <style>
        {`
          *{
            margin:0;
            padding:0;
            box-sizing:border-box;
          }

          .settings-page{
            min-height:100vh;
            background:#f8f1e7;
            padding:40px;
            font-family:sans-serif;
          }

          .top-bar{
            display:flex;
            align-items:center;
            gap:18px;
            margin-bottom:35px;
            flex-wrap:wrap;
          }

          .back-btn{
            border:1px solid #000;
            background:transparent;
            padding:10px 24px;
            border-radius:50px;
            font-size:14px;
            letter-spacing:1px;
            transition:0.3s;
            cursor:pointer;
            font-weight:500;
          }

          .back-btn:hover{
            background:#111;
            color:#fff;
          }

          .page-title{
            font-size:38px;
            color:#111;
            margin-bottom:4px;
            font-weight:700;
          }

          .page-subtitle{
            color:#777;
            font-size:14px;
          }

          .filter-box{
            margin-bottom:30px;
          }

          .filter-select{
            width:280px;
            padding:15px 20px;
            border:none;
            border-radius:18px;
            background:#fff;
            font-size:14px;
            font-weight:600;
            color:#111;
            box-shadow:
              0 8px 20px rgba(0,0,0,0.04);
            outline:none;
            cursor:pointer;
          }

          .content-wrapper{
            display:flex;
            flex-direction:column;
            gap:18px;
          }

          .content-card{
            background:#fff;
            padding:18px;
            border-radius:24px;
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:20px;
            flex-wrap:wrap;
            box-shadow:
              0 5px 18px rgba(0,0,0,0.05);
            transition:0.3s;
          }

          .content-card:hover{
            transform:translateY(-3px);
          }

          .left-side{
            display:flex;
            align-items:center;
            gap:16px;
          }

          .content-img{
            width:100px;
            height:80px;
            object-fit:cover;
            border-radius:14px;
          }

          .content-title{
            font-size:19px;
            margin-bottom:5px;
            color:#111;
            font-weight:700;
          }

          .content-desc{
            color:#777;
            font-size:13px;
            margin-bottom:8px;
          }

          .status{
            display:inline-block;
            padding:5px 12px;
            border-radius:50px;
            font-size:11px;
            font-weight:600;
          }

          .active-status{
            background:#ebfff1;
            color:#169c43;
          }

          .right-side{
            display:flex;
            align-items:center;
            gap:12px;
            flex-wrap:wrap;
          }

          .edit-btn,
          .delete-btn{
            display:flex;
            align-items:center;
            gap:6px;
            border:none;
            padding:10px 18px;
            border-radius:12px;
            cursor:pointer;
            font-weight:600;
            font-size:13px;
            transition:0.3s;
          }

          .edit-btn{
            background:#111;
            color:#fff;
          }

          .delete-btn{
            background:linear-gradient(
              135deg,
              #ff4d4d,
              #d11a2a
            );
            color:#fff;
          }

          .edit-btn:hover,
          .delete-btn:hover{
            transform:translateY(-2px);
          }

          .empty-box{
            background:#fff;
            padding:50px;
            border-radius:24px;
            text-align:center;
          }

          @media(max-width:768px){

            .settings-page{
              padding:20px;
            }

            .page-title{
              font-size:30px;
            }

            .content-card{
              flex-direction:column;
              align-items:flex-start;
            }

            .left-side{
              width:100%;
            }

            .right-side{
              width:100%;
            }

            .edit-btn,
            .delete-btn{
              flex:1;
              justify-content:center;
            }

            .filter-select{
              width:100%;
            }
          }
        `}
      </style>
    </div>
  );
};

export default SettingsPage;