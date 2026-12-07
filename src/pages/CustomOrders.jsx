import { useState } from "react";
import { SectionHeading, useTitle } from "../components/UI";
import { waLink } from "../utils/whatsapp";

const empty = { name: "", phone: "", type: "", colours: "", size: "", details: "", ref: "" };
export default function CustomOrders() {
  useTitle("Custom Crochet Orders | Shibani's Crochet Corner", "Share your idea for a custom handmade crochet piece and enquire on WhatsApp.");
  const [f, setF] = useState(empty); const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault(); const er = {};
    if (!f.name.trim()) er.name = "Enter your name."; if (!/^[+\d][\d\s-]{7,}$/.test(f.phone.trim())) er.phone = "Enter a valid WhatsApp number.";
    if (!f.type.trim()) er.type = "Tell us what you'd like made."; if (!f.details.trim()) er.details = "Add a few customization details.";
    setErr(er); if (Object.keys(er).length) return;
    const msg = `Hello Shibani's Crochet Corner!\n\nI'd like to request a custom order:\n\nName: ${f.name}\nWhatsApp: ${f.phone}\nProduct type: ${f.type}\nPreferred colours: ${f.colours || "Not specified"}\nApproximate size: ${f.size || "Not specified"}\nCustomization details: ${f.details}\nReference image: ${f.ref || "None"}\n\nThank you!`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };
  const Field = ({ k, label, area, req, ph }) => (<label className="field">{label}{req && " *"}
    {area ? <textarea rows="4" value={f[k]} onChange={set(k)} placeholder={ph} /> : <input value={f[k]} onChange={set(k)} placeholder={ph} type={k === "ref" ? "url" : "text"} />}
    {err[k] && <span className="err">{err[k]}</span>}</label>);
  return (<main className="wrap narrow section"><SectionHeading title="Let's Create Something Special" text="Have a design in mind? Shibani's Crochet Corner welcomes custom crochet requests. Share your idea, preferred colours, size and inspiration, and let's bring your handmade creation to life." />
    <form className="form" onSubmit={submit} noValidate>
      <Field k="name" label="Customer Name" req /><Field k="phone" label="WhatsApp Number" req ph="+91 …" />
      <Field k="type" label="Product Type" req ph="e.g. keychain, bag, Gopal's dress" /><Field k="colours" label="Preferred Colours" />
      <Field k="size" label="Approximate Size" /><Field k="details" label="Customization Details" area req />
      <Field k="ref" label="Reference Image URL (optional)" ph="https://…" />
      <button className="btn" type="submit">Send Enquiry on WhatsApp</button>
      <p className="note">Custom orders are subject to design feasibility and confirmation of price and production time.</p>
    </form></main>);
}
