import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/signup";
import LoginForm from "./pages/login";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}
