/* global React, NH, NHIcons */
const { useState } = React;
const { ICalendar, IPin, IClock, IChevR } = NHIcons;

// ---------- Sample data ----------
const EVENTS = [
  {
    id: "e1",
    category: "Music",
    title: "An Evening with the Vienna Chamber Soloists",
    date: "Sat 14 Nov · 19:30",
    venue: "Wigmore Hall · London",
    price: "£85",
    image: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1f10,#5a4220,#1a1208)",
  },
  {
    id: "e2",
    category: "Gastronomy",
    title: "Twelve-Course Tasting · Chef Aurelien Vasseur",
    date: "Fri 20 Nov · 20:00",
    venue: "Le Cellier · Mayfair",
    price: "£240",
    image: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a0f0a,#3a2418,#0a0604)",
  },
  {
    id: "e3",
    category: "Arts",
    title: "Rothko · A Private Viewing",
    sub: "Royal Academy · Burlington",
    date: "Wed 25 Nov · 18:00",
    venue: "Royal Academy · Burlington",
    price: "£65",
    image: "url('https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1408,#6a3018,#1a0a04)",
  },
  {
    id: "e4",
    category: "Fashion",
    title: "Atelier Versailles · Couture Salon",
    date: "Sun 29 Nov · 17:30",
    venue: "Claridge's Ballroom",
    price: "£175",
    image: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a1208,#4a3220,#221a10)",
  },
  {
    id: "e5",
    category: "Music",
    title: "Late Jazz · The Blue Note Quartet",
    date: "Thu 03 Dec · 22:00",
    venue: "Ronnie Scott's · Soho",
    price: "£55",
    image: "url('https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#0a0a14,#1a1a3a,#080812)",
  },
  {
    id: "e6",
    category: "Sports",
    title: "Royal Ascot · Members' Enclosure",
    date: "Sat 12 Dec · 13:00",
    venue: "Ascot Racecourse",
    price: "£195",
    image: "url('https://images.unsplash.com/photo-1551122089-4e3e72477432?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a1408,#4a3a20,#0a0804)",
  },
];

// ---------- Hero (with gallery mosaic backdrop) ----------
function Hero() {
  return (
    <section className="hero noise-overlay">
      <NH.Gallery />
      <div className="hero__scrim" />
      <div className="hero__ornament hero__ornament--top" />
      <div className="container hero__inner">
        <span className="hero__eyebrow">Autumn Season · 2026</span>
        <h1 className="hero__title">Extraordinary <em>Events.</em><br/>Extraordinary Moments.</h1>
        <p className="hero__sub">A curated calendar of opera, gastronomy and private listening rooms — reserved for those who arrive on time.</p>
        <div className="hero__cta">
          <button className="btn btn--primary btn--lg" onClick={() => window.NHNav && window.NHNav("event")}>Explore the Calendar</button>
          <button className="btn btn--secondary btn--lg" onClick={() => window.NHNav && window.NHNav("checkout")}>Become a Member</button>
        </div>
        <div className="hero__rule" />
      </div>
      <div className="hero__ornament hero__ornament--bot" />
    </section>
  );
}

// ---------- Featured rail ----------
function FeaturedRail({ events, selectedDate }) {
  const filtered = selectedDate ? events.filter((e) => e.date === selectedDate) : events;
  const title = selectedDate
    ? `Events on ${new Date(selectedDate).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`
    : "Featured Events";
  const eyebrow = selectedDate ? "Filtered by date" : "June 2026 · Sri Lanka";

  const scrollRef = React.useRef(null);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);

  const checkBounds = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkBounds();
    el.addEventListener("scroll", checkBounds, { passive: true });
    window.addEventListener("resize", checkBounds);
    return () => {
      el.removeEventListener("scroll", checkBounds);
      window.removeEventListener("resize", checkBounds);
    };
  }, [filtered.length, checkBounds]);

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    // ~ one and a half cards per click
    const step = Math.round(el.clientWidth * 0.7);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="rail">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-head__eyebrow">{eyebrow}</p>
            <h2 className="section-head__title">{title}</h2>
          </div>
          <div className="rail__nav">
            <button className="rail__arrow" onClick={() => scrollBy(-1)} disabled={atStart} aria-label="Scroll left">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
            </button>
            <button className="rail__arrow" onClick={() => scrollBy(1)} disabled={atEnd} aria-label="Scroll right">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7"/></svg>
            </button>
            <a className="section-head__link" href="#">View all →</a>
          </div>
        </div>
        {filtered.length ? (
          <div className="rail__wrap">
            <div className="rail__scroll" ref={scrollRef}>
              {filtered.map((e) => <NH.EventCard key={e.id} event={e} />)}
            </div>
            <div className={"rail__fade rail__fade--l" + (atStart ? " is-hidden" : "")} aria-hidden="true" />
            <div className={"rail__fade rail__fade--r" + (atEnd ? " is-hidden" : "")} aria-hidden="true" />
          </div>
        ) : (
          <div className="rail__empty">
            <span className="section-head__eyebrow" style={{ color: "var(--ivory-faint)" }}>No evenings booked</span>
            <p className="rail__empty-body">Nothing in the calendar for that date — try another night, or browse the rest of the season.</p>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------- Editorial band ----------
function Editorial() {
  return (
    <section className="editorial">
      <div className="container editorial__inner">
        <div className="editorial__col">
          <span className="section-head__eyebrow">Notes from the curator</span>
          <h2 className="editorial__title">An evening is never the sum of its parts.</h2>
        </div>
        <div className="editorial__col">
          <p className="editorial__body">We don't sell tickets so much as compose evenings — pairing a 1932 Steinway with a forty-cover dining room, or a private viewing with the artist still in the gallery. Our members receive the calendar 48 hours before public sale.</p>
          <a className="editorial__link" href="#">Read the journal →</a>
        </div>
      </div>
    </section>
  );
}

// ---------- Landing Page ----------
function LandingPage() {
  const [cat, setCat] = useState("All");
  const [selectedDate, setSelectedDate] = useState(null);
  // Use Sri Lankan events as primary set; fall back to old EVENTS for variety on no-filter
  const events = NH.SRI_LANKA_EVENTS;
  // Apply category filter on top of date filter
  const visible = cat === "All" ? events : events.filter((e) => e.category === cat);
  return (
    <>
      <NH.Navbar active="Events" />
      <Hero />
      <NH.NHCalendar events={events} value={selectedDate} onChange={setSelectedDate} />
      <section className="filterbar">
        <div className="container">
          <NH.PillRow items={["All", "Music", "Arts", "Gastronomy", "Sports", "Fashion"]} value={cat} onChange={setCat} />
        </div>
      </section>
      <FeaturedRail events={visible} selectedDate={selectedDate} />
      <Editorial />
      <NH.Footer />
    </>
  );
}

window.NH = Object.assign(window.NH || {}, { LandingPage, EVENTS });
