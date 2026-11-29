import React from "react";

const ChangePassword = () => {
  return (
    <div className="min-h-screen place-content-center">
      <div className="justify-center flex">
        <div className="lora-regular bg-linear-to-bl from-blue-300 to-cyan-300 justify-center p-2 sm:p-5 rounded-xl border-none grid gap-2 sm:gap-4">
          <label className="aldrich-regular  text-xl sm:text-2xl ">
            Change The Password
          </label>
          <form className="grid gap-2 sm:gap-4">
            <lable>Enter The Current Password</lable>
            <input
              type="password"
              placeholder="Enter the current password"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />
            <lable>Enter The New Password</lable>
            <input
              type="password"
              placeholder="Enter the new Password"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />

            <input
              type="password"
              placeholder="confirm new Password"
              className="border-b-blue-100 rounded-xl p-1 border-2 border-solid"
              required
            />
            <a href="/Login" className="underline text-blue-500">
              Want to Login ? Click Here..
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

export default ChangePassword;
