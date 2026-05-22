import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  ToastContainer,
  toast,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

const LoginPage = () => {

  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  // LOGIN FUNCTION

  const handleLogin = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // SUCCESS TOAST

      toast.success(res.data.message);

      // SAVE LOGIN

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // REDIRECT

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {

      toast.error(
        error.response.data.message
      );
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}

      <div className="login-left">

        <div className="overlay"></div>

        <div className="left-content">

          <h1>Sharvari Writes</h1>

          <p>
            A space where emotions,
            thoughts and creativity
            come alive through words.
          </p>

        </div>
      </div>

      {/* RIGHT SIDE */}

      <div className="login-right">

        <div className="login-card">

          <h2>Welcome Back</h2>

          <p className="sub-text">
            Login to continue your dashboard
          </p>

          {/* EMAIL */}

          <div className="input-box">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          {/* PASSWORD */}

          <div className="input-box">

            <label>Password</label>

            <div className="password-wrapper">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* OPTIONS */}

          <div className="login-options">

            <label className="remember">

              <input type="checkbox" />

              Remember Me

            </label>

            <span className="forgot">
              Forgot Password?
            </span>

          </div>

          {/* BUTTON */}

          <button
            className="login-btn"
            onClick={handleLogin}
          >
            Login
          </button>

          {/* FOOTER */}

          <p className="bottom-text">
            Don’t have an account?
            <span> Register</span>
          </p>

        </div>
      </div>

      {/* TOAST */}

      <ToastContainer />

      {/* CSS */}

      <style>
        {`
          *{
            margin:0;
            padding:0;
            box-sizing:border-box;
          }

          .login-container{
            min-height:100vh;
            display:flex;
            font-family:sans-serif;
            background:#f8f1e7;
          }

          /* LEFT SIDE */

          .login-left{
            flex:1;
            background:url("https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop");
            background-size:cover;
            background-position:center;
            position:relative;
            display:flex;
            align-items:center;
            justify-content:center;
            padding:40px;
          }

          .overlay{
            position:absolute;
            inset:0;
            background:rgba(0,0,0,0.45);
          }

          .left-content{
            position:relative;
            z-index:2;
            color:#fff;
            max-width:500px;
          }

          .left-content h1{
            font-size:60px;
            margin-bottom:20px;
            font-weight:700;
          }

          .left-content p{
            font-size:18px;
            line-height:1.8;
            opacity:0.9;
          }

          /* RIGHT SIDE */

          .login-right{
            flex:1;
            display:flex;
            justify-content:center;
            align-items:center;
            padding:40px;
          }

          .login-card{
            width:100%;
            max-width:450px;
            background:#fff;
            padding:45px;
            border-radius:30px;
            box-shadow:0 10px 40px rgba(0,0,0,0.08);
          }

          .login-card h2{
            font-size:40px;
            margin-bottom:10px;
            color:#111;
          }

          .sub-text{
            color:#777;
            margin-bottom:35px;
          }

          .input-box{
            margin-bottom:22px;
          }

          .input-box label{
            display:block;
            margin-bottom:10px;
            font-size:14px;
            font-weight:600;
            color:#333;
          }

          .input-box input{
            width:100%;
            padding:15px;
            border-radius:14px;
            border:1px solid #ddd;
            font-size:15px;
            outline:none;
            transition:0.3s;
          }

          .input-box input:focus{
            border-color:#111;
          }

          .password-wrapper{
            position:relative;
          }

          .eye-btn{
            position:absolute;
            top:50%;
            right:15px;
            transform:translateY(-50%);
            background:none;
            border:none;
            cursor:pointer;
            color:#555;
          }

          .login-options{
            display:flex;
            justify-content:space-between;
            align-items:center;
            margin-bottom:30px;
            font-size:14px;
          }

          .remember{
            display:flex;
            align-items:center;
            gap:8px;
            color:#555;
          }

          .forgot{
            color:#111;
            cursor:pointer;
            font-weight:600;
          }

          .login-btn{
            width:100%;
            padding:16px;
            border:none;
            border-radius:14px;
            background:#111;
            color:#fff;
            font-size:16px;
            font-weight:600;
            cursor:pointer;
            transition:0.3s;
          }

          .login-btn:hover{
            transform:translateY(-2px);
            opacity:0.95;
          }

          .bottom-text{
            text-align:center;
            margin-top:25px;
            color:#666;
            font-size:14px;
          }

          .bottom-text span{
            color:#111;
            font-weight:700;
            cursor:pointer;
          }

          /* MOBILE */

          @media(max-width:900px){

            .login-container{
              flex-direction:column;
            }

            .login-left{
              min-height:300px;
            }

            .left-content h1{
              font-size:42px;
            }

            .login-card{
              padding:30px;
            }
          }

          @media(max-width:500px){

            .login-right{
              padding:20px;
            }

            .login-card{
              padding:25px;
              border-radius:20px;
            }

            .login-card h2{
              font-size:32px;
            }

            .left-content h1{
              font-size:34px;
            }

            .left-content p{
              font-size:15px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default LoginPage;