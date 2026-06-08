import React, {

  useState

} from "react";

import {

  useNavigate,
  Link

} from "react-router-dom";

import {

  FaUser,
  FaEnvelope,
  FaLock,
  FaHeartbeat

} from "react-icons/fa";

import "../styles/auth.css";

function Register() {

  const navigate = useNavigate();

  const [name,setName] =
    useState("");

  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");

  /* REGISTER FUNCTION */

const handleRegister = async (e)=>{

  e.preventDefault();

  try{

    const response = await fetch(

      "http://127.0.0.1:5000/register",

      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          name,
          email,
          password
        })
      }
    );

    const data = await response.json();

    if(response.ok){

      alert(
        "Registration Successful"
      );

      navigate("/");

    }else{

      alert(
        data.message
      );
    }

  }catch(error){

    console.log(error);

    alert(
      "Backend Connection Failed"
    );
  }

    /* REDIRECT */

    navigate("/");
  };

  return (

    <div className="auth-page">

      <form

        className="auth-card"

        onSubmit={handleRegister}
      >

        {/* LOGO */}

        <FaHeartbeat className="auth-logo" />

        <h1>
          Create Account
        </h1>

        <p>
          Register to continue
        </p>

        {/* NAME */}

        <div className="auth-input">

          <FaUser />

          <input

            type="text"

            placeholder="Full Name"

            value={name}

            onChange={(e)=>
              setName(e.target.value)
            }

            required
          />

        </div>

        {/* EMAIL */}

        <div className="auth-input">

          <FaEnvelope />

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

          Register

        </button>

        {/* LOGIN LINK */}

        <div className="auth-switch">

          Already have account?

          <Link to="/login">

            Login

          </Link>

        </div>

      </form>

    </div>
  );
}


export default Register;