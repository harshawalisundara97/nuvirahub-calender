/* global React */

// ====== Icons (Lucide-style 1.5 stroke) ======
const Icon = ({ d, size = 16, fill = "none", stroke = "currentColor", sw = 1.5, vb = "0 0 24 24", children }) => (
  <svg width={size} height={size} viewBox={vb} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);
const ICalendar = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" /></Icon>;
const IPin      = (p) => <Icon {...p}><path d="M12 21s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></Icon>;
const ISearch   = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-5-5" /></Icon>;
const IClock    = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 2" /></Icon>;
const ICheck    = (p) => <Icon {...p}><path d="M20 6L9 17l-5-5" /></Icon>;
const IChevR    = (p) => <Icon {...p}><path d="M9 5l7 7-7 7" /></Icon>;
const IMinus    = (p) => <Icon {...p}><path d="M5 12h14" /></Icon>;
const IPlus     = (p) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;

window.NHIcons = { Icon, ICalendar, IPin, ISearch, IClock, ICheck, IChevR, IMinus, IPlus };

// ====== Logo / Wordmark ======
function Wordmark({ size = 40, href = "#" }) {
  return (
    <a href={href} className="nav__brand-img" aria-label="NuviraHub">
      <img src="../../assets/logo-gold.png" alt="NuviraHub" style={{ height: size, width: "auto", display: "block" }} />
    </a>
  );
}

// ====== Theme toggle (dark/light) ======
function ThemeToggle() {
  const [theme, setTheme] = React.useState(() => {
    try { return localStorage.getItem("nh-theme") || "dark"; }
    catch (e) { return "dark"; }
  });
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("nh-theme", theme); } catch (e) {}
  }, [theme]);
  const isLight = theme === "light";
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Switch to dark" : "Switch to light"}
    >
      <span className="theme-toggle__track">
        <span className={"theme-toggle__thumb" + (isLight ? " is-light" : "")}>
          {isLight ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}

// ====== Navbar ======
function Navbar({ active = "Events" }) {
  const links = ["Events", "Calendar", "Venues", "Membership"];
  const nav = (page, e) => { if (e) e.preventDefault(); if (window.NHNav) window.NHNav(page); };
  return (
    <nav className="nav">
      <div className="container nav__inner">
        <a href="#" className="nav__brand-img" onClick={(e) => nav("landing", e)} aria-label="NuviraHub">
          <img src="../../assets/logo-gold.png" alt="NuviraHub" />
        </a>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l}><a href="#" className={l === active ? "is-active" : ""} onClick={(e) => nav("landing", e)}>{l}</a></li>
          ))}
        </ul>
        <div className="nav__actions">
          <ThemeToggle />
          <button className="btn btn--ghost btn--sm" onClick={() => nav("landing")}>Login</button>
          <button className="btn btn--primary btn--sm" onClick={() => nav("checkout")}>Become a Member</button>
        </div>
      </div>
    </nav>
  );
}

// ====== Section divider ======
function SectionRule({ label }) {
  return (
    <div className="section-rule">
      <span className="line" />
      {label ? <>
        <span className="diamond" />
        <span className="label">{label}</span>
        <span className="diamond" />
      </> : null}
      <span className="line" />
    </div>
  );
}

// ====== Filter pill row ======
function PillRow({ items, value, onChange }) {
  return (
    <div className="pill-row" role="tablist">
      {items.map((it) => (
        <button key={it} role="tab" className={"pill" + (value === it ? " is-active" : "")} onClick={() => onChange && onChange(it)}>{it}</button>
      ))}
    </div>
  );
}

// ====== Event card ======
function EventCard({ event }) {
  const go = (e) => { e.preventDefault(); if (window.NHNav) window.NHNav("event"); };
  return (
    <a href="#" className="evt" onClick={go}>
      <div className="evt__img">
        <div className="evt__img-fill" style={{ backgroundImage: event.image }} />
        <span className="evt__badge">{event.category}</span>
      </div>
      <div className="evt__body">
        <h3 className="evt__title">{event.title}</h3>
        <div className="evt__meta">
          <span className="evt__meta-row"><ICalendar />{event.date}</span>
          <span className="evt__meta-row"><IPin />{event.venue}</span>
        </div>
        <div className="evt__foot">
          <span className="evt__price"><small>From</small>{event.price}</span>
          <button className="btn btn--primary btn--sm" onClick={go}>Get Tickets</button>
        </div>
      </div>
    </a>
  );
}

// ====== Footer ======
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <div className="footer__brand">
            <img src="../../assets/logo-gold.png" alt="NuviraHub" className="footer__logo" />
            <p>Curating exceptional evenings — opera, gastronomy, exhibitions and private listening rooms across London, Paris, and Milan.</p>
          </div>
          <div className="footer__col">
            <h4>Discover</h4>
            <ul>
              <li><a href="#">Calendar</a></li>
              <li><a href="#">Venues</a></li>
              <li><a href="#">Editorial</a></li>
              <li><a href="#">Gift Cards</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Members</h4>
            <ul>
              <li><a href="#">Sign in</a></li>
              <li><a href="#">Membership</a></li>
              <li><a href="#">Concierge</a></li>
              <li><a href="#">Refer a friend</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              <li><a href="#">Press</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">support@nuvirahub.com</a></li>
              <li><a href="#">+44 20 0000 0000</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>© 2026 NuviraHub Ltd.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}

// ====== Floating WhatsApp chat button (sticky bottom-right) ======
function WhatsAppFloat({ phone = "447700900000", message = "Hello NuviraHub — I'd like assistance." }) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat with us on WhatsApp">
      <span className="wa-float__tooltip">Reach us on WhatsApp</span>
      <span className="wa-float__bubble">
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <path fill="#fff" d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.7 2.1 6.8L4 29l7.4-2c2 1.1 4.3 1.7 6.6 1.7h.1c6.5 0 11.9-5.4 11.9-12C30 8.4 22.6 3 16 3zm0 22c-2.1 0-4.1-.6-5.9-1.7l-.4-.2-4.4 1.2 1.2-4.3-.3-.4C5 17.9 4.5 16.4 4.5 15 4.5 8.9 9.6 4 16 4s11.5 4.9 11.5 11S22.1 25 16 25zm6.5-7.8c-.4-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.4-.9 1.1-1.1 1.3-.2.2-.4.2-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-.9-1.8-2.1-2-2.4-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.4-.6.1-.2.1-.5 0-.7-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.5-.3.4-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.4c.2.2 2.5 4 6.1 5.6.9.4 1.5.6 2 .8.9.3 1.6.3 2.2.2.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.7-.5z"/>
        </svg>
      </span>
    </a>
  );
}

window.NH = Object.assign(window.NH || {}, {
  Wordmark, Navbar, SectionRule, PillRow, EventCard, Footer, WhatsAppFloat,
});
