import React, { useState } from "react";
import axios from "axios";

import {
  ToastContainer,
  toast,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import SettingsPage from "./Settings";
const API_URL = process.env.REACT_APP_API_URL;

const Dashboard = () => {

  const [activeMenu,
    setActiveMenu] =
    useState("HOME");

  // ================= HOME =================

  const [logoText,
    setLogoText] =
    useState(
      "Sharvari Deshpande"
    );

  const [tagline,
    setTagline] =
    useState(
      "WHERE THOUGHTS TURN INTO WORDS"
    );


  const [smallText1,
    setSmallText1] =
    useState(
      "Thoughts. Poems. Articles."
    );

  const [smallText2,
    setSmallText2] =
    useState(
      "A space where feelings find their voice."
    );

  const [buttonText,
    setButtonText] =
    useState(
      "Read My Writings"
    );

  // ================= ABOUT =================

  const [aboutImage,
    setAboutImage] =
    useState(null);

  const [aboutInput1,
    setAboutInput1] =
    useState(
      "BEHIND THE WORD"
    );

  const [aboutInput2,
    setAboutInput2] =
    useState(
      "Sharvari Deshpande"
    );

  const [aboutDesc,
    setAboutDesc] =
    useState(
      "I believe in expressing ideas through creativity and building meaningful connections that leave a lasting impression."
    );

  // ================= THOUGHT =================

  const [thoughtCategory,
    setThoughtCategory] =
    useState("");

  const [thoughtTitle,
    setThoughtTitle] =
    useState("");

  const [thoughtImage,
    setThoughtImage] =
    useState(null);

  const [thoughtExcerpt,
    setThoughtExcerpt] =
    useState("");

  const [thoughtContent,
    setThoughtContent] =
    useState("");

  // ================= POEM =================

  const [poemCategory,
    setPoemCategory] =
    useState("");

  const [poemTitle,
    setPoemTitle] =
    useState("");

  const [poemImage,
    setPoemImage] =
    useState(null);

  const [poemExcerpt,
    setPoemExcerpt] =
    useState("");

  const [poemContent,
    setPoemContent] =
    useState("");

  // ================= ARTICLE =================

  const [articleCategory,
    setArticleCategory] =
    useState("");

  const [articleTitle,
    setArticleTitle] =
    useState("");

  const [articleImage,
    setArticleImage] =
    useState(null);

  const [articleExcerpt,
    setArticleExcerpt] =
    useState("");

  const [articleContent,
    setArticleContent] =
    useState("");

  // ================= SAVE HOME =================

  const saveHomeData =
    async () => {

      try {

        const formData =
          new FormData();

        // HOME

        formData.append(
          "logoText",
          logoText
        );

        formData.append(
          "tagline",
          tagline
        );


        formData.append(
          "smallText1",
          smallText1
        );

        formData.append(
          "smallText2",
          smallText2
        );

        formData.append(
          "buttonText",
          buttonText
        );

        // ABOUT

        formData.append(
          "aboutHeading",
          aboutInput1
        );

        formData.append(
          "aboutName",
          aboutInput2
        );

        formData.append(
          "aboutDesc",
          aboutDesc
        );

        // IMAGE

        if (aboutImage) {

          formData.append(
            "aboutImage",
            aboutImage
          );

        }

        const res =
          await axios.post(
            `${API_URL}/api/home/save-home`,
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        toast.success(
          res.data.message
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed To Save"
        );

      }
    };

  // ================= SAVE THOUGHT =================

  const saveThought =
    async () => {

      try {

        const formData =
          new FormData();

        formData.append(
          "category",
          thoughtCategory
        );

        formData.append(
          "title",
          thoughtTitle
        );

        formData.append(
          "excerpt",
          thoughtExcerpt
        );

        formData.append(
          "content",
          thoughtContent
        );

        // IMAGE

        if (thoughtImage) {

          formData.append(
            "image",
            thoughtImage
          );

        }

        const res =
          await axios.post(
           `${API_URL}/api/thought/create-thought`,
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        toast.success(
          res.data.message
        );

        // RESET

        setThoughtCategory(
          ""
        );

        setThoughtTitle("");

        setThoughtImage(
          null
        );

        setThoughtExcerpt(
          ""
        );

        setThoughtContent(
          ""
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed To Save"
        );

      }
    };

  // ================= SAVE POEM =================

  const savePoem =
    async () => {

      try {

        const formData =
          new FormData();

        formData.append(
          "category",
          poemCategory
        );

        formData.append(
          "title",
          poemTitle
        );

        formData.append(
          "excerpt",
          poemExcerpt
        );

        formData.append(
          "content",
          poemContent
        );

        // IMAGE

        if (poemImage) {

          formData.append(
            "image",
            poemImage
          );

        }

        const res =
          await axios.post(
            `${API_URL}/api/poem/create-poem`,
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        toast.success(
          res.data.message
        );

        // RESET

        setPoemCategory("");

        setPoemTitle("");

        setPoemImage(null);

        setPoemExcerpt("");

        setPoemContent("");

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed To Save"
        );

      }
    };

  // ================= SAVE ARTICLE =================

  const saveArticle =
    async () => {

      try {

        const formData =
          new FormData();

        formData.append(
          "category",
          articleCategory
        );

        formData.append(
          "title",
          articleTitle
        );

        formData.append(
          "excerpt",
          articleExcerpt
        );

        formData.append(
          "content",
          articleContent
        );

        // IMAGE

        if (articleImage) {

          formData.append(
            "image",
            articleImage
          );

        }

        const res =
          await axios.post(
            `${API_URL}/api/article/create-article`,
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        toast.success(
          res.data.message
        );

        // RESET

        setArticleCategory("");

        setArticleTitle("");

        setArticleImage(null);

        setArticleExcerpt("");

        setArticleContent("");

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed To Save"
        );

      }
    };

  return (

    <div className="dashboard-page">

      {/* TOP */}

      <div className="top-section">

        <h1 className="dashboard-title">
          Dashboard
        </h1>

        <nav className="menu-wrapper">

          <ul className="menu-list">

            {[
              "HOME",
              "THOUGHTS",
              "POEMS",
              "ARTICLES",
              "SETTINGS",
            ].map(
              (
                item,
                index
              ) => (

                <li
                  key={index}
                  onClick={() =>
                    setActiveMenu(
                      item
                    )
                  }
                  className={`menu-item ${
                    activeMenu ===
                    item
                      ? "active-menu"
                      : ""
                  }`}
                >
                  {item}
                </li>

              )
            )}

          </ul>

        </nav>

      </div>

      {/* PAGE */}

      <div className="page-content">

        {/* HOME */}

        {activeMenu ===
          "HOME" && (

          <div className="dashboard-card">

            <h2 className="section-title">
              Home & About Dashboard
            </h2>

            <input
              type="text"
              placeholder="Logo Text"
              value={logoText}
              onChange={(e) =>
                setLogoText(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="Tagline"
              value={tagline}
              onChange={(e) =>
                setTagline(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />
            <textarea
              rows="4"
              placeholder="Small Text 1"
              value={smallText1}
              onChange={(e) =>
                setSmallText1(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <textarea
              rows="4"
              placeholder="Small Text 2"
              value={smallText2}
              onChange={(e) =>
                setSmallText2(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="Button Text"
              value={buttonText}
              onChange={(e) =>
                setButtonText(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <hr />

            <h3 className="about-heading">
              About Section
            </h3>

            <input
              type="text"
              placeholder="About Small Heading"
              value={aboutInput1}
              onChange={(e) =>
                setAboutInput1(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="About Name"
              value={aboutInput2}
              onChange={(e) =>
                setAboutInput2(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <textarea
              rows="5"
              placeholder="About Description"
              value={aboutDesc}
              onChange={(e) =>
                setAboutDesc(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <input
              type="file"
              className="form-control custom-input"
              onChange={(e) =>
                setAboutImage(
                  e.target.files[0]
                )
              }
            />

            <button
              className="save-btn"
              onClick={
                saveHomeData
              }
            >
              Save Home Data
            </button>

          </div>

        )}

        {/* THOUGHTS */}

        {activeMenu ===
          "THOUGHTS" && (

          <div className="dashboard-card">

            <h2 className="section-title">
              Thoughts Dashboard
            </h2>

            <input
              type="text"
              placeholder="Category"
              value={
                thoughtCategory
              }
              onChange={(e) =>
                setThoughtCategory(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="Title"
              value={thoughtTitle}
              onChange={(e) =>
                setThoughtTitle(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="file"
              className="form-control custom-input"
              onChange={(e) =>
                setThoughtImage(
                  e.target.files[0]
                )
              }
            />

            <textarea
              rows="3"
              placeholder="Short Excerpt"
              value={
                thoughtExcerpt
              }
              onChange={(e) =>
                setThoughtExcerpt(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <textarea
              rows="7"
              placeholder="Full Content"
              value={
                thoughtContent
              }
              onChange={(e) =>
                setThoughtContent(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <button
              className="save-btn"
              onClick={
                saveThought
              }
            >
              Save Thought
            </button>

          </div>

        )}

        {/* POEMS */}

        {activeMenu ===
          "POEMS" && (

          <div className="dashboard-card">

            <h2 className="section-title">
              Poems Dashboard
            </h2>

            <input
              type="text"
              placeholder="Category"
              value={poemCategory}
              onChange={(e) =>
                setPoemCategory(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="Title"
              value={poemTitle}
              onChange={(e) =>
                setPoemTitle(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="file"
              className="form-control custom-input"
              onChange={(e) =>
                setPoemImage(
                  e.target.files[0]
                )
              }
            />

            <textarea
              rows="3"
              placeholder="Short Excerpt"
              value={poemExcerpt}
              onChange={(e) =>
                setPoemExcerpt(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <textarea
              rows="7"
              placeholder="Full Poem Content"
              value={poemContent}
              onChange={(e) =>
                setPoemContent(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <button
              className="save-btn"
              onClick={savePoem}
            >
              Save Poem
            </button>

          </div>

        )}

        {/* ARTICLES */}

        {activeMenu ===
          "ARTICLES" && (

          <div className="dashboard-card">

            <h2 className="section-title">
              Articles Dashboard
            </h2>

            <input
              type="text"
              placeholder="Category"
              value={
                articleCategory
              }
              onChange={(e) =>
                setArticleCategory(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="text"
              placeholder="Title"
              value={
                articleTitle
              }
              onChange={(e) =>
                setArticleTitle(
                  e.target.value
                )
              }
              className="form-control custom-input"
            />

            <input
              type="file"
              className="form-control custom-input"
              onChange={(e) =>
                setArticleImage(
                  e.target.files[0]
                )
              }
            />

            <textarea
              rows="3"
              placeholder="Short Excerpt"
              value={
                articleExcerpt
              }
              onChange={(e) =>
                setArticleExcerpt(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <textarea
              rows="7"
              placeholder="Full Article Content"
              value={
                articleContent
              }
              onChange={(e) =>
                setArticleContent(
                  e.target.value
                )
              }
              className="form-control custom-input"
            ></textarea>

            <button
              className="save-btn"
              onClick={
                saveArticle
              }
            >
              Save Article
            </button>

          </div>

        )}

      </div>

      {/* SETTINGS */}

      {activeMenu ===
        "SETTINGS" && (
        <SettingsPage />
      )}

      <ToastContainer />

      {/* CSS */}

      <style>{`

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .dashboard-page{
          min-height:100vh;
          background:#f8f1e7;
          font-family:sans-serif;
        }

        .top-section{
          padding:40px 20px;
          text-align:center;
        }

        .dashboard-title{
          font-size:55px;
          font-weight:700;
          margin-bottom:30px;
        }

        .menu-wrapper{
          display:flex;
          justify-content:center;
        }

        .menu-list{
          display:flex;
          gap:20px;
          list-style:none;
          background:#fff;
          padding:15px 25px;
          border-radius:50px;
          flex-wrap:wrap;
          justify-content:center;
          box-shadow:
            0 5px 20px rgba(0,0,0,0.08);
        }

        .menu-item{
          cursor:pointer;
          font-size:13px;
          font-weight:600;
          transition:0.3s;
          position:relative;
        }

        .active-menu{
          color:#111;
        }

        .active-menu::after{
          content:'';
          position:absolute;
          width:100%;
          height:2px;
          background:#111;
          left:0;
          bottom:-5px;
        }

        .page-content{
          padding:40px;
        }

        .dashboard-card{
          background:#fff;
          padding:30px;
          border-radius:24px;
          box-shadow:
            0 5px 20px rgba(0,0,0,0.05);
        }

        .section-title{
          margin-bottom:25px;
          font-size:28px;
          font-weight:700;
        }

        .about-heading{
          margin:25px 0 15px;
          font-weight:700;
        }

        .custom-input{
          margin-bottom:15px;
          padding:14px;
          border-radius:12px;
          border:1px solid #ddd;
          box-shadow:none !important;
        }

        .custom-input:focus{
          border-color:#111;
        }

        .save-btn{
          width:100%;
          border:none;
          padding:15px;
          border-radius:14px;
          background:#111;
          color:#fff;
          font-weight:600;
          margin-top:10px;
          transition:0.3s;
        }

        .save-btn:hover{
          opacity:0.9;
        }

        @media(max-width:768px){

          .dashboard-title{
            font-size:38px;
          }

          .page-content{
            padding:20px;
          }

          .dashboard-card{
            padding:20px;
          }

          .menu-list{
            border-radius:20px;
            width:100%;
          }

        }

      `}</style>

    </div>

  );
};

export default Dashboard;