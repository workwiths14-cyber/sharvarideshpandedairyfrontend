import React from "react";

import Home from "./Ui/Home/Home";
import Contact from "./Ui/Pages/Contactus";

import {
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import Aboutme from "./Ui/Pages/Aboutme";
import Poems from "./Ui/Pages/Poems";
import Articles from "./Ui/Pages/Articles";
import Thoughts from "./Ui/Pages/Thoughts";
import Post from "./Ui/Pages/Post";

import Dashboard from "./Dashboard/Dashboard";
import LoginPage from "./Dashboard/Login";
import SettingsPage from "./Dashboard/Settings";

import PoemPost from "./Ui/Pages/PoemPost";
import SingleArticle from "./Ui/Pages/SingleArticle";

import EditThought from "./Dashboard/EditThought";
import EditPoem from "./Dashboard/EditPoem";
import EditArticle from "./Dashboard/EditArticle";

// ================= PROTECTED ROUTE =================

const ProtectedRoute = ({
  children,
}) => {

  const isLoggedIn =
    localStorage.getItem(
      "isLoggedIn"
    );

  return isLoggedIn
    ? children
    : <Navigate to="/login" />;
};

const App = () => {

  return (

    <Routes>

      {/* PUBLIC ROUTES */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/about"
        element={<Aboutme />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/thoughts"
        element={<Thoughts />}
      />

      <Route
        path="/poems"
        element={<Poems />}
      />

      <Route
        path="/articles"
        element={<Articles />}
      />

      <Route
        path="/post/:id"
        element={<Post />}
      />

      <Route
        path="/poem/:id"
        element={<PoemPost />}
      />

      <Route
        path="/article/:id"
        element={
          <SingleArticle />
        }
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      {/* PROTECTED ROUTES */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-thought/:id"
        element={
          <ProtectedRoute>
            <EditThought />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-poem/:id"
        element={
          <ProtectedRoute>
            <EditPoem />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-article/:id"
        element={
          <ProtectedRoute>
            <EditArticle />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
};

export default App;

