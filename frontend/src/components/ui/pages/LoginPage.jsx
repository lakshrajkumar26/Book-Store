import React, { useState } from 'react'
import { Input } from '../input'
import { Label } from "@radix-ui/react-label";
import axios from 'axios';
import { Button } from '../button';
import {useNavigate } from 'react-router-dom';


const LoginPage = () => {

const navigate = useNavigate();    
const [formData ,setFormData] = useState({
    username : "",
    password : "",
});
const [message , setMessage] = useState("");
const [error , setError] = useState("");

const handleChange = (e) => {
    console.log(e);
    setFormData({...formData , [e.target.name] : e.target.value});
 }

 const handleSubmit = async(e) => {
    e.preventDefault();
   try{
    const res = await axios.post("http://localhost:8080/api/auth/login",formData , {withCredentials: true});
      console.log(res.data);
      setMessage(res.data?.message)
    const token = res.headers["authorization"]?.split(" ")[1]; 
    if(token){
        localStorage.setItem("token",token); 
    }
    navigate("/dashboard")
   }
   catch(err){
    console.log(err)
    setError(err.response?.data?.error);
   }
 };
  return (
  <>
    <div className='flex justify-center items-center min-h-screen bg-gray-100 p-4'>
        <div className='rounded-2xl bg-white p-6 shadow-lg  w-full  md:w-[500px] lg:w-[600px]'>
            <h1 className='text-2xl text-gray-800 text-center md-6 '>Login with your Account</h1>
            <form className='space-y-4' onSubmit={handleSubmit}>
            <div>
                <Label>Username</Label>
                <Input placeholder="enter your username" name="username" onChange={ (e) =>handleChange(e)}></Input>
            </div>
              <div>
                <Label>Password</Label>
                <Input placeholder="enter your password" name="password" type="password" onChange={ (e) =>handleChange(e)}></Input>
            </div>
            <Button className='w-full' type='submit'>Login</Button>
            </form>
            {message && <p className='text-green-600 mt-4'>{message}</p>}
             {error ? <p className='mt-4 text-red-600'>{error}</p>:null}
        </div>
    </div>
 </> 
 )
}

export default LoginPage