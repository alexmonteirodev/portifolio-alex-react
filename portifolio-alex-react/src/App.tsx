import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import SpinUpCase from "./pages/spinup";
import MovaCase from "./pages/mova";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mova" element={<MovaCase />} />
        <Route path="/spinup" element={<SpinUpCase />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
