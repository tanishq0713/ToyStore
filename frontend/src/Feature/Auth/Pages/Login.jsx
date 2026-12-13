import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './../../Toys/Pages/css/login.css';  

const Login = () => {


    const [form,setform]=useState({
        email:"",
        password:""
    });

    const navigate= useNavigate();

    const handlechange=(e)=>{
        setform({...form,  [e.target.name]:e.target.value});
    };

    const handleLogin= async()=>{

        try{
            const res = await axios.post("http://localhost:8080/api/auth/login",form);

            localStorage.setItem("token",res.data);

            navigate("/admin");
        }
        catch(err){
            alert("invalid credential");
        }
    }
    


    return (
        <div className="login-page">
    <div className="login-card">

      <h2>🔐 Login</h2>

      <h3>Email</h3>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        onChange={handlechange}
      />

      <h3>Password</h3>
      <input
        type="password"
        name="password"
        placeholder="Enter your password"
        onChange={handlechange}
      />

      <button onClick={handleLogin}>Login</button>

      <p className="mt-3">
        New User? <Link to="/register">Register</Link>
      </p>

    </div>
  </div>
    );
}

export default Login;
