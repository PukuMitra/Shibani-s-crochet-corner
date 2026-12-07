import { useState } from "react";
import { products } from "../data/products";
import { Lightbox, SectionHeading, useTitle } from "../components/UI";

const groups = ["All", "Flowers", "Soft Toys", "Accessories", "Bags", "Decorations", "Behind the Scenes"];
const photos = products.flatMap((p) => p.images.map((src) => ({ src, alt: p.name, group: p.gallery })));
export default function Gallery() {
  useTitle("Gallery | Shibani's Crochet Corner", "A glimpse of handmade crochet creations by Shibani's Crochet Corner.");
  const [g, setG] = useState("All"); const [open, setOpen] = useState(null);
  const list = photos.filter((x) => g === "All" || x.group === g);
  return (<main className="wrap section"><SectionHeading title="A Glimpse of Handmade Happiness" text="Tap any photo to enlarge it." />
    <div className="pills">{groups.map((x) => <button key={x} className={`pill ${x === g ? "on" : ""}`} onClick={() => setG(x)}>{x}</button>)}</div>
    {list.length ? <div className="masonry">{list.map((x) => <button key={x.src} className="mitem" onClick={() => setOpen(x)}><img src={x.src} alt={x.alt} loading="lazy" /></button>)}</div>
      : <div className="empty"><h3>Coming soon</h3><p>Photos for {g} will be added soon.</p></div>}
    {open && <Lightbox src={open.src} alt={open.alt} onClose={() => setOpen(null)} />}
  </main>);
}
