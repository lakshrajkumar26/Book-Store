import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { Button } from "../button";
import axios from "axios";
const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error ,setError] = useState("");
  const [message,setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const res = await axios.post(
        "http://localhost:8080/api/auth/register",
        formData
      );
      console.log(res.data.newUser);
      setMessage(res.data?.message || "registration successful!");
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || err.message ||"something went wrong");
    }
  };
  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 ">
        <div className="w-full rounded-2xl bg-white shadow-lg p-6  md:w-[500px] lg:w-[600px]">  
          <h2 className="text-2xl font-bond text-gray-800 text-center mb-6">
            Create an Account
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label>Full Name</Label>
              <Input
                name="username"
                placeholder="Enter your username"
                onChange={handleChange}
              ></Input>
            </div>
            <div>
              <Label>Email</Label>
              <Input name="email" placeholder="Enter you email" onChange={handleChange}></Input>
            </div>
            <div>
              <Label>Password</Label>
              <Input
                name="password"
                type="password"
                onChange={handleChange}
                placeholder="Enter you password"
              ></Input>
            </div>
            <Button type="submit" className="w-full">
              Submit
            </Button>
            {message && <p className="mt-6 text-green-600">{message}</p>}
            {error ? <p className="mt-6 text-red-600"></p> :null}
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
