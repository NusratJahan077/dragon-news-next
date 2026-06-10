"use client";

import { authClient } from "@/lib/auth-client";
import React from "react";
import { useForm } from "react-hook-form";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleRegisterFunction = async (data) => {
    console.log(data);
    console.log(data ,"data");
    const {email ,name , photo ,password} =data ;


    const {data: res ,error} =await authClient.signUp.email(
      {
    name: name,
    email: email ,
    password: password ,
    image: photo ,
    callbackURL: "/",
    });

 console.log(res ,error) ;
   
  };

  return (
    <div className="container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100">
      <div className="w-full max-w-md p-6 rounded-xl bg-white">

        <h2 className="font-medium text-3xl mb-6 text-center">
          Register your account
        </h2>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(handleRegisterFunction)}
        >

          {/* Name */}
          <div>
            <label className="font-semibold text-lg">Your Name</label>
            <input
              type="text"
              className="input bg-[#e2e2e2] w-full mt-1"
              placeholder="Enter your name"
              {...register("name", {
                required: "Name field is required",
              })}
            />
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Photo URL */}
          <div>
            <label className="font-semibold text-lg"> photo</label>
            <input
              type="text"
              className="input bg-[#e2e2e2] w-full mt-1"
              placeholder="Enter photo URL"
              {...register("photo")}
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold text-lg">Email</label>
            <input
              type="email"
              className="input bg-[#e2e2e2] w-full mt-1"
              placeholder="Enter your email address"
              {...register("email", {
                required: "Email field is required",
              })}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold text-lg">Password</label>
            <input
              type="password"
              className="input bg-[#e2e2e2] w-full mt-1"
              placeholder="Enter password"
              {...register("password", {
                required: "Password field is required",
              })}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>

          <button className="btn w-full bg-[#403F3F] text-white">
            Register
          </button>

        </form>
      </div>
    </div>
  );
};

export default RegisterPage;