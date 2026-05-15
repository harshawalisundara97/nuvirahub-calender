/* global React, NH, NHIcons */
const { useState: useStateED } = React;
const { ICalendar: IcCal, IPin: IcPin, IClock: IcClk, ICheck: IcChk, IMinus: IcMin, IPlus: IcPlus } = NHIcons;

// ---------- Performers row ----------
function Performers() {
  const list = [
    { name: "Hélène Grimaud", role: "Piano", img: "linear-gradient(135deg,#3a2814,#1a1208)" },
    { name: "Quartetto di Milano", role: "Strings", img: "linear-gradient(135deg,#2a1a10,#0a0604)" },
    { name: "Marcus Vale", role: "Conductor", img: "linear-gradient(135deg,#3a2a18,#1a0e06)" },
    { name: "Ines Aubert", role: "Soprano", img: "linear-gradient(135deg,#2a1808,#0a0402)" },
  ];
  return (
    <div className="perf-row">
      {list.map((p) => (
        <div className="perf" key={p.name}>
          <div className="perf__avatar" style={{ backgroundImage: p.img }} />
          <div className="perf__meta">
            <div className="perf__name">{p.name}</div>
            <div className="perf__role">{p.role}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------- Venue panel ----------
function VenuePanel() {
  return (
    <div className="venue">
      <div className="venue__map" aria-hidden="true">
        <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="rgba(139,110,46,0.18)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="400" height="240" fill="#141414" />
          <rect width="400" height="240" fill="url(#grid)" />
          <path d="M0 140 Q 80 100 160 130 T 320 110 T 400 130" stroke="rgba(139,110,46,0.4)" fill="none" strokeWidth="1.2" />
          <path d="M40 200 L 360 200" stroke="rgba(139,110,46,0.5)" fill="none" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="200" cy="120" r="6" fill="#C9A84C" />
          <circle cx="200" cy="120" r="14" fill="none" stroke="rgba(201,168,76,0.4)" />
        </svg>
      </div>
      <div className="venue__meta">
        <div>
          <div className="venue__name">Wigmore Hall</div>
          <div className="venue__addr">36 Wigmore Street · London W1U 2BP</div>
        </div>
        <a className="venue__link" href="#">Open in Maps →</a>
      </div>
    </div>
  );
}

// ---------- Tier row ----------
function TierRow({ tier, price, avail, availColor, count, setCount, selected, onSelect }) {
  return (
    <div className={"tier" + (selected ? " is-selected" : "")} onClick={onSelect}>
      <div className="tier__main">
        <div className="tier__name">{tier}</div>
        <span className={"tier__avail tier__avail--" + availColor}>
          <span className="dot" /> {avail}
        </span>
      </div>
      <div className="tier__row">
        <div className="tier__price">{price}</div>
        <div className="stepper" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => setCount(Math.max(0, count - 1))} aria-label="decrease"><IcMin size={14} /></button>
          <span>{count}</span>
          <button onClick={() => setCount(count + 1)} aria-label="increase"><IcPlus size={14} /></button>
        </div>
      </div>
    </div>
  );
}

// ---------- Ticket purchase card ----------
function PurchaseCard() {
  const [gen, setGen] = useStateED(0);
  const [vip, setVip] = useStateED(2);
  const [plat, setPlat] = useStateED(0);
  const subtotal = gen * 85 + vip * 145 + plat * 285;
  return (
    <aside className="purchase">
      <div className="purchase__top" />
      <div className="purchase__body">
        <div className="purchase__head">
          <span className="section-head__eyebrow" style={{ margin: 0 }}>Select Tier</span>
          <span className="purchase__hint">Sat 14 Nov · 19:30</span>
        </div>
        <div className="tier-list">
          <TierRow tier="General" price="£85" avail="Available" availColor="green" count={gen} setCount={setGen} selected={gen > 0} />
          <TierRow tier="VIP" price="£145" avail="Limited" availColor="amber" count={vip} setCount={setVip} selected={vip > 0} />
          <TierRow tier="Platinum" price="£285" avail="2 left" availColor="amber" count={plat} setCount={setPlat} selected={plat > 0} />
        </div>
        <div className="purchase__sum">
          <div className="purchase__sum-row"><span>Subtotal</span><span>£{subtotal}</span></div>
          <div className="purchase__sum-row purchase__sum-row--muted"><span>Booking fee</span><span>£{Math.round(subtotal * 0.05)}</span></div>
          <div className="purchase__sum-row purchase__sum-row--total"><span>Total</span><span className="gold">£{subtotal + Math.round(subtotal * 0.05)}</span></div>
        </div>
        <button className="btn btn--primary btn--full btn--lg" onClick={() => window.NHNav && window.NHNav("checkout")}>Secure Your Tickets</button>
        <p className="purchase__legal">Tickets held for 10 minutes at checkout · Members save 8%</p>
      </div>
    </aside>
  );
}

// ---------- Event Detail Page ----------
function EventDetailPage() {
  return (
    <>
      <NH.Navbar active="Events" />
      <section className="ed-hero">
        <div className="ed-hero__bg" style={{ backgroundImage: "linear-gradient(135deg,#2a1f10 0%,#5a4220 50%,#1a1208 100%)" }} />
        <div className="ed-hero__scrim" />
        <div className="container ed-hero__inner">
          <span className="ed-hero__badge">Music · Chamber</span>
          <h1 className="ed-hero__title">An Evening with the<br/>Vienna Chamber Soloists</h1>
          <div className="ed-hero__meta">
            <span><IcCal size={15} /> Saturday 14 November · 19:30</span>
            <span className="ed-hero__sep">·</span>
            <span><IcPin size={15} /> Wigmore Hall, London</span>
            <span className="ed-hero__sep">·</span>
            <span><IcClk size={15} /> 2 hr 10 min · with interval</span>
          </div>
        </div>
      </section>

      <section className="ed-body">
        <div className="container ed-body__grid">
          <div className="ed-body__col">
            <div className="ed-section">
              <span className="section-head__eyebrow">About the evening</span>
              <h2 className="ed-section__title">A programme of Schubert &amp; Brahms.</h2>
              <p className="ed-section__body">The Vienna Chamber Soloists return to Wigmore Hall for an evening centred on the late Schubert quintet and Brahms's clarinet trio — programmes that demand intimacy and find it. Champagne reception in the Bechstein Room from 18:30; doors at 19:00.</p>
              <p className="ed-section__body muted">A note from the artistic director, Marcus Vale, will accompany every printed programme. Members receive a digital recording of the evening one week after the concert.</p>
            </div>

            <div className="ed-section">
              <span className="section-head__eyebrow">Performers</span>
              <Performers />
            </div>

            <div className="ed-section">
              <span className="section-head__eyebrow">Venue</span>
              <VenuePanel />
            </div>
          </div>
          <div className="ed-body__col ed-body__col--side">
            <PurchaseCard />
          </div>
        </div>
      </section>

      <NH.Footer />
    </>
  );
}

window.NH = Object.assign(window.NH || {}, { EventDetailPage });
