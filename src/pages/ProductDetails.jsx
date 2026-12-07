import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MessageCircle, ArrowLeft, ZoomIn } from "lucide-react";
import { products, productTypeLabel, availabilityLabel } from "../data/products";
import { ProductCard } from "../components/Cards";
import { Lightbox, useTitle } from "../components/UI";
import { waLink, productMsg, priceLabel, DELIVERY_NOTE } from "../utils/whatsapp";

export default function ProductDetails() {
  const { id } = useParams(); const p = products.find((x) => x.id === id);
  const [i, setI] = useState(0); const [qty, setQty] = useState(1); const [zoom, setZoom] = useState(false);
  useTitle(p ? `${p.name} | Shibani's Crochet Corner` : "Product not found | Shibani's Crochet Corner", p?.description);
  if (!p) return (<main className="wrap empty"><h1>Product not found</h1><Link className="btn" to="/shop">Back to Shop</Link></main>);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category && x.id !== p.id)).slice(0, 4);
  const rows = [["Colours", p.colors.join(", ")], ["Approximate size", p.size], ["Production", productTypeLabel(p.productionType)], ["Customization", p.customizable ? "Available, ask on WhatsApp" : "Not available"]];
  return (<main className="wrap section">
    <Link to="/shop" className="back"><ArrowLeft size={16} /> Back to Shop</Link>
    <div className="pd">
      <div><button className="img-box big" onClick={() => setZoom(true)} aria-label="Enlarge image"><img src={p.images[i]} alt={p.name} /><span className="zoom"><ZoomIn size={18} /></span></button>
        {p.images.length > 1 && <div className="thumbs">{p.images.map((s, n) => <button key={s} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Show image ${n + 1}`}><img src={s} alt="" /></button>)}</div>}</div>
      <div className="pd-info">
        <span className="tag">{p.category}</span><h1>{p.name}</h1><p className="price big">{priceLabel(p)}</p>
        <div className="badges"><span className="badge">{availabilityLabel(p.availability)}</span></div>
        <p>{p.description}</p>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="qty"><span>Quantity</span><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button><b>{qty}</b><button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button></div>
        <a className="btn wa-big" href={waLink(productMsg(p, qty))} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Enquire / Order on WhatsApp</a>
        {p.productionType !== "ready-made" && <p className="note">You can discuss colours and customization when you enquire.</p>}
        <p className="note">{DELIVERY_NOTE}</p>
      </div>
    </div>
    <h2 className="mt">You May Also Like</h2><div className="grid prods">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
    {zoom && <Lightbox src={p.images[i]} alt={p.name} onClose={() => setZoom(false)} />}
  </main>);
}
