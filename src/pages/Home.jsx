import { Link } from "react-router-dom";
import { Hand, Heart, Gift, Palette } from "lucide-react";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { CategoryCard, ProductCard } from "../components/Cards";
import { Reveal, SectionHeading, useTitle } from "../components/UI";

const features = [
  [Hand, "Made by Hand", "Every creation is individually crafted."], [Heart, "Made with Love", "Each piece receives personal attention."],
  [Gift, "Thoughtful Gifts", "Handmade pieces for special moments."], [Palette, "Custom Creations", "Personalize colours, designs and details."],
];
export default function Home() {
  useTitle("Shibani's Crochet Corner | Handmade Crochet Creations", "Explore handmade crochet flowers, accessories, soft toys, bags and thoughtful gifts at Shibani's Crochet Corner. Discover unique handmade creations and enquire directly on WhatsApp.");
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const preview = products.slice(0, 6);
  return (<main>
    <section className="hero wrap">
      <div className="hero-text">
        <span className="eyebrow">Made with love, one stitch at a time</span>
        <h1>Little Stitches.<br />A Whole Lot of Love.</h1>
        <p>Discover beautiful handmade crochet creations, thoughtfully crafted with care, creativity and a personal touch. From charming accessories to meaningful gifts, every stitch tells a story.</p>
        <div className="cta-row"><Link className="btn" to="/shop">Explore Collection</Link><Link className="btn ghost" to="/custom-orders">Create Something Custom</Link></div>
      </div>
      <div className="hero-art"><div className="arch"><img src="/images/bottle-covers/crochet-bottle-covers.jpg" alt="Handmade crochet bottle covers decorated with flowers and bees" /></div>
        <img className="hero-mini" src="/images/keychains/sunflower-keychain.jpg" alt="Handmade crochet sunflower keychain" /></div>
    </section>
    <section className="section cream-2"><Reveal><div className="wrap narrow center">
      <SectionHeading title="Welcome to Our Little Crochet Corner" />
      <p>Every creation at Shibani's Crochet Corner is lovingly handmade, bringing together creativity, patience and the beauty of handcrafted details. Whether you're looking for a thoughtful gift or something special for yourself, there's a little handmade happiness waiting for you.</p>
      <Link className="btn ghost" to="/about">Discover Our Story</Link></div></Reveal></section>
    <section className="section wrap"><SectionHeading title="Explore Our Handmade Collections" />
      <div className="grid cats">{categories.filter((c) => c.home).map((c) => <CategoryCard key={c.name} c={c} />)}</div></section>
    <section className="section wrap"><SectionHeading title="Made with Love, Picked for You" />
      <div className="grid prods">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      <div className="center mt"><Link className="btn ghost" to="/shop">View All Products</Link></div></section>
    <section className="section cream-2"><div className="wrap"><SectionHeading title="More Than Just Yarn and Stitches" />
      <div className="grid feats">{features.map(([I, t, d]) => <div className="feat" key={t}><I size={30} /><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
    <section className="section"><div className="wrap banner"><h2>Dream It. We'll Crochet It.</h2>
      <p>Have a special idea in mind? Let's turn your imagination into something handmade. Share your preferred colours, designs or inspiration, and let's create something uniquely yours.</p>
      <Link className="btn" to="/custom-orders">Request a Custom Order</Link></div></section>
    <section className="section wrap"><SectionHeading title="A Glimpse of Handmade Happiness" />
      <div className="grid gprev">{preview.map((p) => <Link to="/gallery" key={p.id} className="img-box sq"><img src={p.images[0]} alt={p.name} loading="lazy" /></Link>)}</div>
      <div className="center mt"><Link className="btn ghost" to="/gallery">View Full Gallery</Link></div></section>
    <section className="section final"><div className="wrap center"><h2>Bring Home Something Handmade</h2>
      <p>Every stitch carries a little love. Find your next favourite handmade creation.</p><Link className="btn" to="/shop">Explore the Collection</Link></div></section>
  </main>);
}
