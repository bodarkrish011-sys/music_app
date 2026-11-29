import React from "react";
import Login from "./page/Login.jsx";
import Register from "./page/Register.jsx";
import ChangePassword from "./page/ChangePassword.jsx";
import Dashboard from "./page/Dashboard.jsx";
import { BrowserRouter, Routes, Route } from "react-router";

const App = () => {
  return (
    <div className="bg-linear-to-bl from-gray-800 to-slate-900 min-h-screen ">
      <BrowserRouter>
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/ChangePassword" element={<ChangePassword />} />
          <Route path="/Dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
