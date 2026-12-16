import { useState, useEffect } from "react";

// Small shared building blocks. Icons are inline SVG strokes (no emoji UI).

const PATHS = {
  drop: "M12 3.5c3.2 4.1 6 7.6 6 10.8A6 6 0 0 1 6 14.3c0-3.2 2.8-6.7 6-10.8z",
  syringe: "m18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6",
  map: "M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4zM9 4v13M15 6.5v13",
  card: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM7 10h4M7 14h7M15.5 9.5v3M14 11h3",
  plus: "M12 5v14M5 12h14",
  arrow: "M9 6l6 6-6 6",
  back: "M15 6l-6 6 6 6",
  external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
  alert: "M12 4 2.5 20h19L12 4zM12 10v4M12 17.2v.1",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  chat: "M4 5h16v11H8l-4 4V5zM8 9h8M8 12h5",
  close: "M6 6l12 12M18 6 6 18",
  check: "M5 12.5l4.5 4.5L19 7",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  shield: "M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6L12 3z",
  print: "M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M7 14h10v6H7z",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  upload: "M12 15V4M7 9l5-5 5 5M5 20h14",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9S14.5 18.5 12 21c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z",
};

export function Icon({ name, className = "w-5 h-5", strokeWidth = 1.7 }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Card({ children, className = "", tone = "white" }) {
  const tones = {
    white: "bg-white border-stone-200",
    blood: "bg-blood-50 border-blood-100",
    pine: "bg-pine-50 border-pine-100",
    amber: "bg-amber-50 border-amber-200",
    ghost: "bg-transparent border-stone-300 border-dashed",
  };
  return <div className={`border rounded-lg p-4 ${tones[tone]} ${className}`}>{children}</div>;
}

export function SectionLabel({ children, className = "", right = null }) {
  return (
    <div className={`flex items-center justify-between mb-2.5 ${className}`}>
      <div className="label">{children}</div>
      {right}
    </div>
  );
}

export function H2({ children, className = "" }) {
  return <h2 className={`font-serif text-lg font-semibold text-ink leading-snug ${className}`}>{children}</h2>;
}

// Horizontally scrollable segmented tabs.
export function Tabs({ tabs, active, onChange, accent = "blood" }) {
  const on = accent === "blood" ? "border-blood-600 text-blood-700" : "border-pine-600 text-pine-700";
  return (
    <div className="flex gap-4 overflow-x-auto px-5 border-b border-stone-200 bg-paper no-print" style={{ scrollbarWidth: "none" }}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)}
          className={`py-2.5 text-[13px] font-medium whitespace-nowrap border-b-2 -mb-px transition-colors ${active === tab.id ? on : "border-transparent text-stone-500 hover:text-stone-800"}`}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function ScreenHeader({ title, kicker, right, children }) {
  return (
    <header className="px-5 pt-6 pb-3 flex-shrink-0 bg-paper">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {kicker && <div className="label mb-1">{kicker}</div>}
          <h1 className="font-serif text-[26px] font-semibold leading-tight text-ink">{title}</h1>
        </div>
        <div className="flex-shrink-0 pt-1 no-print">{right}</div>
      </div>
      {children}
    </header>
  );
}

export function BulletList({ items, marker = "—", className = "" }) {
  return (
    <ul className={`flex flex-col gap-2 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-stone-700">
          <span className="flex-shrink-0 text-stone-400">{marker}</span><span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Sheet({ title, kicker, onClose, children, footer = null }) {
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose?.(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-ink/40" />
      <div role="dialog" aria-modal="true" className="relative bg-paper rounded-t-xl w-full max-w-md shadow-2xl flex flex-col" style={{ maxHeight: "90dvh" }} onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3 border-b border-stone-200 flex-shrink-0">
          <div className="min-w-0">
            {kicker && <div className="label mb-0.5">{kicker}</div>}
            <div className="font-serif text-lg font-semibold leading-snug">{title}</div>
          </div>
          <button onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-md border border-stone-300 flex items-center justify-center text-stone-500 hover:text-ink flex-shrink-0">
            <Icon name="close" className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-auto px-5 py-4 flex flex-col gap-4">{children}</div>
        {footer && <div className="px-5 pb-5 pt-2 flex-shrink-0">{footer}</div>}
      </div>
    </div>
  );
}

export function Button({ children, onClick, variant = "primary", accent = "blood", className = "", disabled, type = "button" }) {
  const primary = accent === "blood" ? "bg-blood-600 hover:bg-blood-700 text-white" : accent === "pine" ? "bg-pine-600 hover:bg-pine-700 text-white" : "bg-ink hover:bg-stone-800 text-paper";
  const styles = {
    primary: primary,
    outline: "border border-stone-300 bg-white hover:border-stone-500 text-ink",
    ghost: "text-stone-600 hover:text-ink",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-medium transition-colors disabled:opacity-35 ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}

// `group` renders a div (for chip/button groups) instead of a <label>, so the
// buttons inside keep their own accessible names.
export function Field({ label, children, hint, group = false }) {
  const Tag = group ? "div" : "label";
  return (
    <Tag className="block" {...(group ? { role: "group", "aria-label": label } : {})}>
      <span className="block text-[13px] font-medium text-stone-700 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-[12px] text-stone-500 mt-1">{hint}</span>}
    </Tag>
  );
}

export const inputCls = "w-full border border-stone-300 rounded-md px-3 py-2.5 text-[15px] bg-white focus:outline-none focus:ring-2 focus:ring-stone-400";

export function Chip({ active, onClick, children, accent = "pine" }) {
  const on = accent === "blood" ? "bg-blood-600 border-blood-600 text-white" : accent === "pine" ? "bg-pine-600 border-pine-600 text-white" : "bg-ink border-ink text-paper";
  return (
    <button onClick={onClick} aria-pressed={!!active}
      className={`px-3 py-1.5 rounded-md border text-[13px] font-medium whitespace-nowrap transition-colors ${active ? on : "border-stone-300 text-stone-700 bg-white hover:border-stone-500"}`}>
      {children}
    </button>
  );
}

export function ExtLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 underline decoration-stone-300 underline-offset-2 hover:decoration-current ${className}`}>
      {children}<Icon name="external" className="w-3.5 h-3.5 opacity-60" />
    </a>
  );
}

export function RowButton({ icon, title, subtitle, onClick, accent = "blood" }) {
  const ic = accent === "blood" ? "bg-blood-50 text-blood-700" : "bg-pine-50 text-pine-700";
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 bg-white border border-stone-200 rounded-lg p-3.5 text-left hover:border-stone-400 transition-colors">
      <span className={`w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 ${ic}`}><Icon name={icon} /></span>
      <span className="flex-1 min-w-0">
        <span className="block text-[15px] font-medium text-ink">{title}</span>
        {subtitle && <span className="block text-[13px] text-stone-500 mt-0.5">{subtitle}</span>}
      </span>
      <Icon name="arrow" className="w-4 h-4 text-stone-400" />
    </button>
  );
}

export function formatDate(d, lang, opts = { day: "numeric", month: "long", year: "numeric" }) {
  if (!d) return "";
  const date = new Date(d.length === 10 ? d + "T00:00" : d);
  if (isNaN(date)) return d;
  const loc = lang === "sr" ? "sr-Latn-RS" : lang === "en" ? "en-GB" : "ru-RU";
  try { return date.toLocaleDateString(loc, opts); } catch { return date.toLocaleDateString(undefined, opts); }
}

// A "book" section: a header that opens and closes the content below it.
export function Collapsible({ title, subtitle, tone = "white", defaultOpen = false, children, icon = null }) {
  const [open, setOpen] = useState(defaultOpen);
  const tones = {
    white: "bg-white border-stone-200",
    blood: "bg-blood-50 border-blood-100",
    pine: "bg-pine-50 border-pine-100",
    amber: "bg-amber-50 border-amber-200",
  };
  return (
    <div className={`border rounded-lg ${tones[tone]}`}>
      <button onClick={() => setOpen(o => !o)} aria-expanded={open}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left">
        {icon}
        <span className="flex-1 min-w-0">
          <span className="block text-[15px] font-semibold text-ink leading-snug">{title}</span>
          {subtitle && <span className="block text-[12px] text-stone-500 mt-0.5">{subtitle}</span>}
        </span>
        <svg className={`w-4 h-4 text-stone-500 flex-shrink-0 transition-transform ${open ? "rotate-90" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      </button>
      {open && <div className="px-4 pb-4 -mt-1">{children}</div>}
    </div>
  );
}
