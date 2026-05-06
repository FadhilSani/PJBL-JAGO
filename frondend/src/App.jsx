
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Halaman-halaman
import HotelSentimentUI from "./pages/HotelSentimentUI";
import Tentang from "./pages/Tentang";
import Hotel from "./pages/Hotel";
import Fitur from "./pages/Fitur";
import HotelB from "./pages/HotelB";
import HotelA from "./pages/HotelA";
import HotelC from "./pages/HotelC";
import HotelD from "./pages/HotelD";
import HotelE from "./pages/HotelE";

// Navbar tetap global
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<HotelSentimentUI />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/fitur" element={<Fitur />} />
        <Route path="/HotelB" element={<HotelB />} />
        <Route path="/HotelA" element={<HotelA />} />
        <Route path="/HotelC" element={<HotelC />} />
        <Route  path="/HotelD" element={<HotelD />} />
        <Route  path="/HotelE" element={<HotelE />} />
      </Routes>
    </Router>
  );
}
