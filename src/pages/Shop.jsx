import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Flower2 } from "lucide-react";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { ProductCard } from "../components/Cards";
import { SectionHeading, useTitle } from "../components/UI";
import { DELIVERY_NOTE } from "../utils/whatsapp";

export default function Shop() {
  useTitle("Shop Handmade Crochet | Shibani's Crochet Corner", "Browse handmade crochet keychains, bags, hair accessories, bottle covers and more.");
  const [params, setParams] = useSearchParams(); const cat = params.get("cat") || "All Products"; const [q, setQ] = useState("");
  const list = useMemo(() => products.filter((p) => (cat === "All Products" || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase())), [cat, q]);
  const pick = (c) => (c === "All Products" ? setParams({}) : setParams({ cat: c }));
  return (<main className="wrap section">
    <SectionHeading title="Our Handmade Collection" text="Explore thoughtfully handcrafted crochet creations, each made with care and creativity." />
    <div className="toolbar"><label className="search"><Search size={18} /><input type="search" placeholder="Search products" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} /></label></div>
    <div className="pills" role="tablist">{["All Products", ...categories.map((c) => c.name)].map((c) => <button key={c} className={`pill ${c === cat ? "on" : ""}`} onClick={() => pick(c)}>{c}</button>)}</div>
    {list.length ? <div className="grid prods">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      : <div className="empty"><Flower2 size={44} /><h3>Nothing here yet</h3><p>{q ? "No products match your search." : `${cat} will be added soon. Ask on WhatsApp or request a custom piece.`}</p></div>}
    <p className="note center mt">{DELIVERY_NOTE}</p>
  </main>);
}
