import { Routes, Route } from "react-router";

import Navbar from "./layout/Navbar";
import Home from "./Home";

import Projects from "./Projects";
import Contact from "./Contact";
import Error404 from "./Error404";

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Navbar />} />
      </Routes>
    </>
  );
}
