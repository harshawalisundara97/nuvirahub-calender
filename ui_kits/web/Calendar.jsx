/* global React */
const { useState: useStateCAL, useMemo: useMemoCAL } = React;

// ---------- Sri Lankan event data with real dates ----------
const SRI_LANKA_EVENTS = [
  { id: "sl1", category: "Music",      title: "Symphony Under the Stars",         date: "2026-06-05", time: "19:30", venue: "Nelum Pokuna · Colombo",          city: "Colombo",  price: "LKR 8,500",
    image: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1f10,#5a4220,#1a1208)" },
  { id: "sl2", category: "Gastronomy", title: "Ministry of Crab · Chef's Counter", date: "2026-06-07", time: "20:00", venue: "Old Dutch Hospital · Colombo",     city: "Colombo",  price: "LKR 22,000",
    image: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a0f0a,#3a2418,#0a0604)" },
  { id: "sl3", category: "Arts",       title: "Geoffrey Bawa · Lunuganga at Dusk", date: "2026-06-12", time: "17:00", venue: "Lunuganga Estate · Bentota",       city: "Bentota",  price: "LKR 12,000",
    image: "url('https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1408,#6a3018,#1a0a04)" },
  { id: "sl4", category: "Fashion",    title: "Colombo Fashion Week · Couture",    date: "2026-06-14", time: "19:00", venue: "Galle Face Hotel",                 city: "Colombo",  price: "LKR 18,500",
    image: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a1208,#4a3220,#221a10)" },
  { id: "sl5", category: "Music",      title: "Late Jazz · Park Street Mews",      date: "2026-06-19", time: "22:00", venue: "Park Street Mews · Colombo 02",    city: "Colombo",  price: "LKR 6,500",
    image: "url('https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#0a0a14,#1a1a3a,#080812)" },
  { id: "sl6", category: "Sports",     title: "Galle Test · Day Two Pavilion",     date: "2026-06-21", time: "10:00", venue: "Galle International Stadium",      city: "Galle",    price: "LKR 14,000",
    image: "url('https://images.unsplash.com/photo-1551122089-4e3e72477432?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a1408,#4a3a20,#0a0804)" },
  { id: "sl7", category: "Arts",       title: "Esala Perahera · Royal Box",        date: "2026-06-26", time: "20:30", venue: "Temple of the Tooth · Kandy",      city: "Kandy",    price: "LKR 26,000",
    image: "url('https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1408,#6a3018,#1a0a04)" },
  { id: "sl8", category: "Gastronomy", title: "Cinnamon Sounds · Open Air Dinner", date: "2026-06-26", time: "19:30", venue: "Cinnamon Grand Rooftop · Colombo", city: "Colombo",  price: "LKR 19,500",
    image: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#1a0f0a,#3a2418,#0a0604)" },
  { id: "sl9", category: "Music",      title: "Tropical Strings · Mount Lavinia",  date: "2026-06-28", time: "18:00", venue: "Mount Lavinia Hotel · Verandah",   city: "Mt Lavinia", price: "LKR 9,000",
    image: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1f10,#5a4220,#1a1208)" },
];

// ---------- Calendar helpers ----------
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

function pad(n) { return String(n).padStart(2, "0"); }
function ymd(d) { return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }

function buildMonthGrid(year, month) {
  // month is 0..11; Returns 42 cells (6 weeks).
  const first = new Date(year, month, 1);
  // JS getDay: 0=Sun..6=Sat — convert to Mon-first (0=Mon..6=Sun)
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const dayNum = i - offset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      cells.push({ key: `e${i}`, empty: true });
    } else {
      const d = new Date(year, month, dayNum);
      cells.push({ key: `d${dayNum}`, day: dayNum, iso: ymd(d), date: d });
    }
  }
  return cells;
}

// ---------- Calendar component ----------
function NHCalendar({ events, value, onChange }) {
  // Default to June 2026 — where our seeded events live.
  const [cursor, setCursor] = useStateCAL(new Date(2026, 5, 1));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const eventsByDay = useMemoCAL(() => {
    const m = new Map();
    for (const e of events) {
      m.set(e.date, (m.get(e.date) || 0) + 1);
    }
    return m;
  }, [events]);

  const cells = useMemoCAL(() => buildMonthGrid(year, month), [year, month]);

  const go = (delta) => {
    const d = new Date(year, month + delta, 1);
    setCursor(d);
  };

  return (
    <section className="nhcal-section">
      <div className="aurora" aria-hidden="true">
        <div className="aurora__photo" />
        <div className="aurora__blob aurora__blob--a" />
        <div className="aurora__blob aurora__blob--b" />
        <div className="aurora__blob aurora__blob--c" />
        <div className="aurora__blob aurora__blob--d" />
        <div className="aurora__blob aurora__blob--e" />
        <div className="aurora__veil" />
      </div>

      <div className="container nhcal__inner">
        <div className="nhcal__head">
          <span className="section-head__eyebrow">The Calendar · Sri Lanka</span>
          <h2 className="nhcal__title">Choose a night.<br/><em>We'll take care of the evening.</em></h2>
        </div>

        <div className="nhcal">
          <div className="nhcal__top">
            <button className="nhcal__nav" onClick={() => go(-1)} aria-label="Previous month">‹</button>
            <div className="nhcal__month">
              <span className="nhcal__month-name">{MONTHS[month]}</span>
              <span className="nhcal__month-year">{year}</span>
            </div>
            <button className="nhcal__nav" onClick={() => go(1)} aria-label="Next month">›</button>
          </div>

          <div className="nhcal__weekdays">
            {DAY_LABELS.map((d) => <span key={d}>{d}</span>)}
          </div>

          <div className="nhcal__grid">
            {cells.map((c) => {
              if (c.empty) return <span key={c.key} className="nhcal__cell nhcal__cell--empty" />;
              const count = eventsByDay.get(c.iso) || 0;
              const isSelected = value === c.iso;
              const cls = "nhcal__cell" + (count > 0 ? " has-events" : "") + (isSelected ? " is-selected" : "");
              return (
                <button
                  key={c.key}
                  className={cls}
                  onClick={() => onChange(isSelected ? null : c.iso)}
                  style={{ animationDelay: `${(c.day || 0) * 18}ms` }}
                >
                  <span className="nhcal__cell-num">{c.day}</span>
                  {count > 0 ? <span className="nhcal__cell-dots" aria-label={`${count} events`}>
                    {Array.from({length: Math.min(count, 3)}).map((_, i) => <span key={i} className="nhcal__cell-dot" />)}
                  </span> : null}
                </button>
              );
            })}
          </div>

          <div className="nhcal__legend">
            <span><span className="nhcal__legend-dot" /> Events available</span>
            <button className="nhcal__clear" onClick={() => onChange(null)} disabled={!value}>
              {value ? "Clear filter" : "Showing all dates"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

window.NH = Object.assign(window.NH || {}, { NHCalendar, SRI_LANKA_EVENTS });
