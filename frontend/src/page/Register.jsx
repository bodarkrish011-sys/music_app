import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen place-content-center">
      <div className="justify-center flex">
        <div className="lora-regular bg-linear-to-bl from-blue-300 to-cyan-300 justify-center p-2 sm:p-5 rounded-xl border-none grid gap-2 sm:gap-4">
          <label className="aldrich-regular  text-xl sm:text-2xl ">
            Welcome to Register Page{" "}
          </label>
          <form className="grid gap-1 sm:gap-2">
            <input
              type="text"
              placeholder="Enter The Name"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />
            <input
              type="email"
              placeholder="Enter The Email"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />

            <label>Select Gender :</label>
            <select className="border-b-blue-100 rounded-xl p-1 border-2 border-solid">
              <option className="text-black">Male</option>
              <option className="text-black">Female</option>
              <option className="text-black">Other</option>
            </select>

            <label>Enter Date Of Birth</label>
            <input
              type="date"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />
            <input
              type="password"
              placeholder="Enter the Password"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />

            <input
              type="password"
              placeholder="Confirm the Password"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />
            <a href="/Login" className="underline text-blue-500">
              Already Register ? Click Here..
            </a>
            <div className="justify-center flex">
              <button className="bg-teal-200 text-slate-900 focus:outline-2 hover:bg-teal-300  rounded-xl border-none w-20 sm:w-30 md:w-40 lg:w-50">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
