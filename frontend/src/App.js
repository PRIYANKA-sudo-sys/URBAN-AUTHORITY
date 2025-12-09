
import React, { useState, useEffect } from "react";
import { BrowserRouter, Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/login_component";
import SignUp from "./components/signup_component";
import UserDetails from "./components/userDetails";
import AdminHome from "./components/adminHome";
//import About from "./components/about";
import ProtectedRoute from "./components/ProtectedRoute";
import User from "./pages/User";
import Police from "./components/Police";
import ForgotPassword from "./components/ForgotPassword";
import ConfirmPassword from "./components/newpassword";
import MunicipalityDashboard from "./components/municipal";
import MunicipalDetails from "./components/MunicipalDetails";
import PoliceDetails from "./components/PoliceDetails";




function App() {


  return (
    <>
    <BrowserRouter>
   
    <Routes>
          <Route path="/adminHome" element={<AdminHome/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/" element={<Login/>}/>
          <Route path="/register" element={<SignUp/>}/>
          <Route path="/userDetails" element={<UserDetails/>}/>
          <Route path="/police" element={<Police/>}/>
          <Route path="/forgot" element={<ForgotPassword/>}/>
          <Route path="/reset-password/:id/:token" element={<ConfirmPassword />} />
          <Route path="/municipal" element={<MunicipalityDashboard />} />
          <Route path="/MunicipalDetails" element={<MunicipalDetails />} />
          <Route path="/PoliceDetails" element={<PoliceDetails/>} />
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;