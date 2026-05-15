/* global React, NH, NHIcons */
const { ICheck: IcChkCONF, ICalendar: IcCalCONF, IPin: IcPinCONF, IClock: IcClkCONF } = NHIcons;

function ConfirmationPage() {
  return (
    <>
      <NH.Navbar active="Events" />
      <section className="confirm">
        <div className="container confirm__inner">
          <div className="confirm__seal" aria-hidden="true">
            <svg viewBox="0 0 80 80" fill="none" stroke="currentColor">
              <circle cx="40" cy="40" r="36" strokeWidth="1" opacity="0.5" />
              <circle cx="40" cy="40" r="28" strokeWidth="1" opacity="0.35" />
              <circle cx="40" cy="40" r="20" strokeWidth="1.5" />
              <path d="M30 41 L 37 49 L 52 32" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <span className="section-head__eyebrow">Order #NH-2026-1184</span>
          <h1 className="confirm__title">Your evening<br/>is reserved.</h1>
          <p className="confirm__sub">A confirmation and your ticket passes have been sent to <span className="ivory">alex@hesketh.co</span>. They are already waiting in your account under <a href="#" className="gold">My Tickets</a>.</p>

          <div className="confirm__rule" />

          <div className="confirm__card">
            <div className="confirm__card-img" style={{ backgroundImage: "linear-gradient(135deg,#2a1f10 0%,#5a4220 50%,#1a1208 100%)" }}>
              <span className="evt__badge">Music · Chamber</span>
            </div>
            <div className="confirm__card-body">
              <h2 className="confirm__card-title">Vienna Chamber Soloists</h2>
              <div className="confirm__card-meta">
                <span><IcCalCONF size={14} /> Saturday 14 November · 19:30</span>
                <span><IcPinCONF size={14} /> Wigmore Hall, London</span>
                <span><IcClkCONF size={14} /> Doors 19:00 · Champagne reception 18:30</span>
              </div>
              <div className="confirm__tier-row">
                <div className="confirm__tier-block">
                  <div className="confirm__tier-label">VIP</div>
                  <div className="confirm__tier-val">× 2</div>
                </div>
                <div className="confirm__tier-block">
                  <div className="confirm__tier-label">General</div>
                  <div className="confirm__tier-val">× 1</div>
                </div>
                <div className="confirm__tier-block confirm__tier-block--right">
                  <div className="confirm__tier-label">Paid</div>
                  <div className="confirm__tier-val gold">£362.25</div>
                </div>
              </div>
            </div>
          </div>

          <div className="confirm__actions">
            <button className="btn btn--primary btn--lg" onClick={() => window.NHNav && window.NHNav("landing")}>Add to Calendar</button>
            <button className="btn btn--secondary btn--lg" onClick={() => window.NHNav && window.NHNav("landing")}>View My Tickets</button>
          </div>

          <div className="confirm__next">
            <span className="section-head__eyebrow">Whilst you're here</span>
            <h3 className="confirm__next-title">Three more evenings worth considering.</h3>
            <div className="confirm__next-rail">
              {NH.EVENTS.slice(1, 4).map((e) => <NH.EventCard key={e.id} event={e} />)}
            </div>
          </div>
        </div>
      </section>
      <NH.Footer />
    </>
  );
}

window.NH = Object.assign(window.NH || {}, { ConfirmationPage });
