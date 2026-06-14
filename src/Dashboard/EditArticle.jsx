import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
  useParams,
} from "react-router-dom";
const API_URL = process.env.REACT_APP_API_URL;

const EditArticle = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const [loading, setLoading] =
    useState(false);

  const [preview, setPreview] =
    useState("");

  const [formData, setFormData] =
    useState({
      category: "",
      title: "",
      excerpt: "",
      content: "",
      image: null,
    });

  // ================= FETCH ARTICLE =================

  const fetchArticle = async () => {

    try {

      const res = await axios.get(
  `${API_URL}/api/article/${id}`
);

      const article =
        res.data.article || res.data;

      setFormData({
        category: article.category,
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        image: null,
      });

      setPreview(
  `${API_URL}/${article.image}`
);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchArticle();

  }, []);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // ================= HANDLE IMAGE =================

  const handleImage = (e) => {

    const file = e.target.files[0];

    setFormData({
      ...formData,
      image: file,
    });

    setPreview(
      URL.createObjectURL(file)
    );
  };

  // ================= UPDATE =================

  const handleUpdate = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const data =
        new FormData();

      data.append(
        "category",
        formData.category
      );

      data.append(
        "title",
        formData.title
      );

      data.append(
        "excerpt",
        formData.excerpt
      );

      data.append(
        "content",
        formData.content
      );

      if (formData.image) {

        data.append(
          "image",
          formData.image
        );
      }

      await axios.put(
        `http://localhost:5000/api/article/update/${id}`,
        data
      );

      alert(
        "Article Updated Successfully"
      );

      navigate("/settings");

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="edit-page">

      <div className="top-section">

        <button
          onClick={() => navigate(-1)}
          className="back-btn"
        >
          ← Back
        </button>

        <div>

          <h1 className="page-title">
            Edit Article
          </h1>

          <p className="page-subtitle">
            Update your article beautifully
          </p>

        </div>

      </div>

      <form
        onSubmit={handleUpdate}
        className="edit-form"
      >

        <div className="left-side">

          <div className="input-group">

            <label>
              Category
            </label>

            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <label>
              Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <label>
              Excerpt
            </label>

            <textarea
              rows="4"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              required
            />

          </div>

          <div className="input-group">

            <label>
              Content
            </label>

            <textarea
              rows="10"
              name="content"
              value={formData.content}
              onChange={handleChange}
              required
            />

          </div>

        </div>

        <div className="right-side">

          <div className="image-card">

            <h3>
              Featured Image
            </h3>

            <label className="upload-box">

              <input
                type="file"
                hidden
                onChange={handleImage}
              />

              {preview ? (

                <img
                  src={preview}
                  alt=""
                  className="preview-img"
                />

              ) : (

                <div className="upload-text">
                  Upload Image
                </div>

              )}

            </label>

          </div>

          <button
            type="submit"
            className="update-btn"
          >

            {loading
              ? "Updating..."
              : "Update Article"}

          </button>

        </div>

      </form>

      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .edit-page{
          min-height:100vh;
          background:#f8f1e7;
          padding:40px;
          font-family:sans-serif;
        }

        .top-section{
          display:flex;
          align-items:center;
          gap:20px;
          margin-bottom:40px;
          flex-wrap:wrap;
        }

        .back-btn{
          border:1px solid #111;
          background:transparent;
          padding:10px 24px;
          border-radius:50px;
          cursor:pointer;
          transition:0.3s;
        }

        .back-btn:hover{
          background:#111;
          color:#fff;
        }

        .page-title{
          font-size:42px;
          font-weight:700;
          color:#111;
        }

        .page-subtitle{
          color:#777;
          margin-top:5px;
        }

        .edit-form{
          display:grid;
          grid-template-columns:2fr 1fr;
          gap:30px;
        }

        .left-side,
        .right-side{
          display:flex;
          flex-direction:column;
          gap:24px;
        }

        .input-group,
        .image-card{
          background:#fff;
          padding:24px;
          border-radius:24px;
          box-shadow:
            0 5px 18px rgba(0,0,0,0.05);
        }

        .input-group label{
          display:block;
          margin-bottom:10px;
          font-weight:700;
          color:#111;
        }

        .input-group input,
        .input-group textarea{
          width:100%;
          border:none;
          outline:none;
          background:#f5f5f5;
          padding:16px;
          border-radius:16px;
          font-size:15px;
        }

        .input-group textarea{
          resize:none;
        }

        .upload-box{
          width:100%;
          height:320px;
          border:2px dashed #ccc;
          border-radius:20px;
          display:flex;
          justify-content:center;
          align-items:center;
          overflow:hidden;
          cursor:pointer;
          background:#fafafa;
          transition:0.3s;
        }

        .upload-box:hover{
          border-color:#111;
        }

        .preview-img{
          width:100%;
          height:100%;
          object-fit:cover;
        }

        .upload-text{
          color:#777;
          font-size:18px;
          font-weight:600;
        }

        .update-btn{
          border:none;
          background:#111;
          color:#fff;
          padding:18px;
          border-radius:18px;
          cursor:pointer;
          font-weight:700;
          font-size:15px;
          transition:0.3s;
        }

        .update-btn:hover{
          transform:translateY(-2px);
        }

        @media(max-width:992px){

          .edit-form{
            grid-template-columns:1fr;
          }

        }

        @media(max-width:768px){

          .edit-page{
            padding:20px;
          }

          .page-title{
            font-size:32px;
          }

          .top-section{
            margin-bottom:25px;
          }

          .input-group,
          .image-card{
            padding:20px;
            border-radius:20px;
          }

          .upload-box{
            height:250px;
          }

          .update-btn{
            width:100%;
          }

        }

      `}</style>

    </div>
  );
};

export default EditArticle;