import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Homepage";
import About from "./components/About";
import Contect from "./components/Contect";
import Join from "./components/Join";
import Product from "./components/Product";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about/" element={<About />} />
        <Route path="contect/" element={<Contect />} />
         <Route path="product/" element={<Product />} />
        <Route path="join/" element={<Join />} />
      </Routes>
    </div>
  );
}

export default App;