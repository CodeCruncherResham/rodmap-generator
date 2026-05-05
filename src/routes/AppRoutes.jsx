import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Generator from "../pages/Generator";
import Roadmap from "../pages/Roadmap";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/generate" element={<Generator />} />
      <Route path="/roadmap" element={<Roadmap />} />
    </Routes>
  );
}