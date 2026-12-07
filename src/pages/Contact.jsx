import { useState } from "react";
import { MessageCircle, MapPin, User, Instagram } from "lucide-react";
import { SectionHeading, useTitle } from "../components/UI";
import { waLink, PHONE_DISPLAY, INSTAGRAM_URL, DELIVERY_NOTE } from "../utils/whatsapp";

export default function Contact() {
  useTitle("Contact | Shibani's Crochet Corner", "Contact Shibani's Crochet Corner on WhatsApp. Based in Jhargram, West Bengal.");
  const [m, setM] = useState("");
  return (<main className="wrap section"><SectionHeading title="Get in Touch" text="The quickest way to reach us is WhatsApp." />
    <div className="contact">
      <div className="card info"><p><User size={18} /> <b>Owner:</b> Shibani</p><p><MessageCircle size={18} /> <b>WhatsApp:</b> {PHONE_DISPLAY}</p><p><MapPin size={18} /> <b>Location:</b> Jhargram, West Bengal, India</p>
        {INSTAGRAM_URL && <p><Instagram size={18} /> <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></p>}
        <a className="btn" href={waLink("Hello Shibani's Crochet Corner!")} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a>
        <p className="note">{DELIVERY_NOTE}</p></div>
      <div className="card info"><h3>Send an enquiry</h3><label className="field">Your message<textarea rows="5" value={m} onChange={(e) => setM(e.target.value)} placeholder="Tell us what you're looking for" /></label>
        <a className="btn ghost" href={waLink(`Hello Shibani's Crochet Corner!\n\n${m || "I'd like to know more about your creations."}`)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a></div>
    </div></main>);
}
