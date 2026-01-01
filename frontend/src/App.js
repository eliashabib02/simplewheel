import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home'
import Inventory from './pages/inventory'
import Honda from "./pages/Honda";
import BMW330i from "./pages/BMW330i";
import MercedesGLB from "./pages/MercedesGLB";
import CamaroZL1 from "./pages/CamaroZL1";
import FordF150 from "./pages/FordF150";
import BMWX5 from "./pages/BMWX5";
import ContactUs from "./pages/ContactUs";
import Signup from "./pages/signup";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/Inventory" element={<Inventory />} />
          <Route path="/Honda" element={<Honda />} />
          <Route path="/BMW330i" element={<BMW330i />} />
          <Route path="/MercedesGLB" element={<MercedesGLB />} />
          <Route path="/CamaroZL1" element={<CamaroZL1 />} />
          <Route path="/FordF150" element={<FordF150 />} />
          <Route path="/BMWX5" element={<BMWX5 />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;