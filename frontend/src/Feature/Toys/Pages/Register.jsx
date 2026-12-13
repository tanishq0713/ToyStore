
import React, { useState } from 'react';
    import {useNavigate,Link} from 'react-router-dom';
import axios from 'axios';
import './css/register.css'


const Register = () => {


    const[form,setform] = useState({

        email:"",
        password:"",
        confirmpassword:""
    });

    const navigate = useNavigate();

    const handlechange = (e) => {

        setform({...form,[e.target.name] : e.target.value})
    }

    const handleRegister = async ()=>{

        if(!form.email|| !form.password ){
            alert("Enter all the fields!!");
            return ;
        }
        if(form.password !== form.confirmpassword){
            alert("Password do not match");
            return;
        }

        try{
            await axios.post("http://localhost:8080/api/auth/register",{

                email:form.email,
                password:form.password
            });
            alert("Registration successful");
            navigate("/login");


        }catch(error){
            alert("User already exist");
            return;
        }
    }


    return (
       <div className="register-page">
    <div className="register-card">

      <h2>🚀 Create Account</h2>

      <h3>Email</h3>
      <input type="email" name="email" placeholder="Enter your email" onChange={handlechange} />

      <h3>Password</h3>
      <input type="password" name="password" placeholder="Enter password" onChange={handlechange} />

      <h3>Confirm Password</h3>
      <input type="password" name="confirmpassword" placeholder="Re-enter password" onChange={handlechange} />

      <br/>
      <button onClick={handleRegister}>Register</button>

      <p className="mt-3">
        Already have an account? <Link to="/login">Login</Link>
      </p>

    </div>
  </div>
    );
}

export default Register;
