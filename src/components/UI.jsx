import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export function useTitle(title, desc) {
  useEffect(() => {
    document.title = title;
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
  }, [title, desc]);
}
export function Reveal({ children, className = "" }) {
  const ref = useRef(); const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(ref.current); return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`}>{children}</div>;
}
export function SectionHeading({ title, text, script }) {
  return (<div className="sec-head">{script && <span className="script">{script}</span>}<h2>{title}</h2>{text && <p>{text}</p>}</div>);
}
export function Lightbox({ src, alt, onClose }) {
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  return (<div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
    <button className="lb-close" aria-label="Close image" onClick={onClose}><X /></button>
    <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
  </div>);
}
