import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DirectiveForm from "./pages/DirectiveForm";
import HospitalPortal from "./pages/HospitalPortal";
import Simulation from "./pages/Simulation";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/directive" element={<DirectiveForm />} />
        <Route path="/hospital" element={<HospitalPortal />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;