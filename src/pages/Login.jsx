import React, {

  useState

} from "react";

import {

  Link

} from "react-router-dom";

import {

  FaUser,
  FaLock,
  FaHeartbeat

} from "react-icons/fa";

import "../styles/auth.css";

function Login() {

  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");

  /* LOGIN */

const handleLogin = async (e)=>{

  e.preventDefault();

  try{

    const response = await fetch(

      "http://127.0.0.1:5000/login",

      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          email,
          password
        })
      }
    );

    const data = await response.json();

    if(response.ok){

      localStorage.setItem(

        "isLoggedIn",

        "true"
      );

      localStorage.setItem(

        "user",

        JSON.stringify(data)
      );

      window.location.href =
      "/home";

    }else{

      alert(data.message);
    }

  }catch(error){

    alert(
      "Backend Connection Failed"
    );

    console.log(error);
  }
};

  return (

    <div className="auth-page">

      <div className="auth-card">

        {/* LOGO */}

        <FaHeartbeat className="auth-logo" />

        <h1>
          Welcome Back
        </h1>

        <p>
          Login to continue
        </p>

        {/* FORM */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <div className="auth-input">

            <FaUser />

            <input

              type="email"

              placeholder="Enter Email"

              value={email}

              onChange={(e)=>
                setEmail(e.target.value)
              }

              required
            />

          </div>

          {/* PASSWORD */}

          <div className="auth-input">

            <FaLock />

            <input

              type="password"

              placeholder="Enter Password"

              value={password}

              onChange={(e)=>
                setPassword(e.target.value)
              }

              required
            />

          </div>

          {/* BUTTON */}

          <button type="submit">

            Login

          </button>

        </form>

        {/* REGISTER */}

        <div className="auth-switch">

          Don't have an account?

          <Link to="/register">

            Register

          </Link>

        </div>

      </div>

    </div>
  );
}
export default Login;