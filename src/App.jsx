import { useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { Navbar, Footer, FloatingWhatsApp } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import About from "./pages/About.jsx";
import Gallery from "./pages/Gallery.jsx";
import CustomOrders from "./pages/CustomOrders.jsx";
import Contact from "./pages/Contact.jsx";

function ScrollTop() { const { pathname } = useLocation(); useEffect(() => window.scrollTo(0, 0), [pathname]); return null; }
const NotFound = () => (<main className="wrap empty"><h1>Page not found</h1><p>That page doesn't exist. Let's get you back to the collection.</p><Link className="btn" to="/shop">Go to Shop</Link></main>);

export default function App() {
  return (<>
    <ScrollTop /><Navbar />
    <Routes>
      <Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetails />} /><Route path="/about" element={<About />} />
      <Route path="/gallery" element={<Gallery />} /><Route path="/custom-orders" element={<CustomOrders />} />
      <Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} />
    </Routes>
    <Footer /><FloatingWhatsApp />
  </>);
}
