import { Link } from "react-router-dom";
import { MessageCircle, Flower2 } from "lucide-react";
import { waLink, productMsg, priceLabel } from "../utils/whatsapp";
import { productTypeLabel, availabilityLabel } from "../data/products";

export function ProductCard({ p }) {
  return (<article className="card pcard">
    <Link to={`/product/${p.id}`} className="img-box"><img src={p.images[0]} alt={p.name} loading="lazy" /></Link>
    <div className="card-body">
      <span className="tag">{p.category}</span>
      <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
      <p className="price">{priceLabel(p)}</p>
      <div className="badges"><span className="badge">{productTypeLabel(p.productionType)}</span><span className="badge soft">{availabilityLabel(p.availability)}</span></div>
      <div className="card-actions">
        <Link className="btn small" to={`/product/${p.id}`}>View Details</Link>
        <a className="icon-btn" href={waLink(productMsg(p, 1))} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${p.name} on WhatsApp`}><MessageCircle size={18} /></a>
      </div>
    </div>
  </article>);
}
export function CategoryCard({ c }) {
  return (<Link to={`/shop?cat=${encodeURIComponent(c.name)}`} className="card ccard">
    <div className="img-box">{c.image ? <img src={c.image} alt={c.name} loading="lazy" /> : <div className="ph"><Flower2 size={40} /><span>Coming soon</span></div>}</div>
    <div className="card-body"><h3>{c.name}</h3><p>{c.short}</p><span className="link">Explore</span></div>
  </Link>);
}
