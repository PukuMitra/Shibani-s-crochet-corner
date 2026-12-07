import { Link } from "react-router-dom";
import { Hand, Heart, Sparkles } from "lucide-react";
import { SectionHeading, useTitle } from "../components/UI";

export default function About() {
  useTitle("About | Shibani's Crochet Corner", "The story behind Shibani's Crochet Corner, handmade crochet from Jhargram, West Bengal.");
  return (<main className="section wrap">
    <div className="about"><img src="/logo/shibanis-logo.png" alt="Shibani's Crochet Corner logo" />
      <div><SectionHeading title="Every Stitch Has a Story" />
        <p>Welcome to Shibani's Crochet Corner, where every stitch is made by hand with care and cozy vibes.</p>
        <p>I craft unique, slow-made pieces—from everyday accessories and thoughtful gifts to custom orders—designed to bring warmth and a personal touch into your life.</p>
        <p>Whether you are treating yourself or shopping for someone special, every piece is created to be loved and kept.</p>
        <p className="sign">— Shibani, Jhargram, West Bengal</p></div></div>
    <div className="grid feats mt">{[[Hand, "Slow-made", "Each piece is crocheted by hand, one stitch at a time."], [Heart, "Personal", "Made with attention to every small detail."], [Sparkles, "Custom ideas", "Colours and designs can be discussed for your piece."]].map(([I, t, d]) => <div className="feat" key={t}><I size={28} /><h3>{t}</h3><p>{d}</p></div>)}</div>
    <div className="grid gprev mt">{["/images/keychains/heart-bow-keychain.jpg", "/images/gajra/red-white-crochet-gajra.jpg", "/images/bags/red-rose-crochet-bag.jpg"].map((s) => <div className="img-box sq" key={s}><img src={s} alt="Handmade crochet by Shibani" loading="lazy" /></div>)}</div>
    <div className="center mt"><p>Come and explore the collection, there's something handmade waiting for you.</p><Link className="btn" to="/shop">Explore the Collection</Link></div>
  </main>);
}
