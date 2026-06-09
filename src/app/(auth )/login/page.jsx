"use client";

import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLoginFunction = (data) => {
    console.log(data);
  };

  return (
    <div className="container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100 ">
      <div className="w-full max-w-md p-6 rounded-xl bg-white ">
        <h2 className="font-medium p-9 text-3xl mb-6 text-center">
          Login your account
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(handleLoginFunction)}>
          <fieldset className="fieldset m-9">
            <legend className="font-semibold text-lg ">
              Email address
            </legend>

            <input
              type="email"
              className="input  bg-[#e2e2e2]"
              placeholder="Enter your email address"
              {...register("email", {
                required: "Email field is required",
              })}
            />

            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}

            <legend className="fieldset-legend text-lg mt-3">
              password
            </legend>

            <input
              type="password"
              className="input bg-[#e2e2e2] mb-7"
              placeholder="Password"
              {...register("password", {
                required: "password field is required",
              })}
            />

            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}

            <button className="btn w-full  bg-[#403F3F] text-white">
              Login
            </button>

            <p className="text-[#706F6F] text-center">
              Dontt Have An Account ?{" "}
              <Link href="/register" className="text-red-700 font-semibold">
                Register
              </Link>
            </p>

          </fieldset>

         
        </form>

      </div>
    </div>
  );
};

export default LoginPage;