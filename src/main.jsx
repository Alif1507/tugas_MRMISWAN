import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Landing";
import Signup from "./components/Signup";
import Signin from "./components/Signin";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        {/* optional: 404 */}
        {/* <Route path="*" element={<div>Not found</div>} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>
);