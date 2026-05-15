/* global React, NH, NHIcons */
const { useState: useStatePAY } = React;
const { ICheck: IcChkPAY } = NHIcons;

// Reuse the StepBar from CheckoutPage if available, otherwise inline it.
function PayStepBar({ step }) {
  const steps = ["Tickets", "Attendee", "Payment"];
  return (
    <div className="checkout__steps">
      {steps.map((label, i) => {
        const idx = i + 1;
        const done = idx < step;
        const active = idx === step;
        return (
          <React.Fragment key={label}>
            <div className={"step" + (done ? " is-done" : "") + (active ? " is-active" : "")}>
              <div className="step__bubble">{done ? <IcChkPAY size={14} /> : idx}</div>
              <div className="step__label">{label}</div>
            </div>
            {i < steps.length - 1 ? <div className={"step__line" + (idx < step ? " is-done" : "")} /> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ===== Visa / Mastercard / Amex marks (inline SVG, stroke-only on dark) =====
function CardMark({ brand }) {
  if (brand === "visa") {
    return (
      <svg width="32" height="14" viewBox="0 0 64 24" aria-label="Visa">
        <text x="0" y="18" fontFamily="Cormorant Garamond, serif" fontSize="20" fontStyle="italic" fontWeight="700" fill="currentColor">VISA</text>
      </svg>
    );
  }
  if (brand === "mc") {
    return (
      <svg width="32" height="20" viewBox="0 0 32 20" aria-label="Mastercard">
        <circle cx="12" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="20" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (brand === "amex") {
    return (
      <svg width="32" height="14" viewBox="0 0 64 24" aria-label="Amex">
        <text x="0" y="17" fontFamily="DM Sans, sans-serif" fontSize="13" letterSpacing="1.6" fontWeight="500" fill="currentColor">AMEX</text>
      </svg>
    );
  }
  return null;
}

function ApplePayMark() {
  return (
    <svg width="36" height="16" viewBox="0 0 60 24" fill="currentColor" aria-label="Apple Pay">
      <path d="M11 5c-.6.7-1.6 1.2-2.5 1.1-.1-1 .4-2 .9-2.6.6-.7 1.7-1.2 2.5-1.3.1 1 -.3 2.1-.9 2.8zM12 6.5c-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.7-2.8-.7-1.5 0-2.8.9-3.6 2.2-1.5 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1.1 2.7-2.2.8-1.2 1.1-2.4 1.1-2.5-.1 0-2.1-.8-2.1-3.2 0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.5-3.1-1.5z"/>
      <text x="20" y="17" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="500">Pay</text>
    </svg>
  );
}
function GooglePayMark() {
  return (
    <svg width="60" height="16" viewBox="0 0 120 24" fill="currentColor" aria-label="Google Pay">
      <text x="0" y="17" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="500" letterSpacing="0.5">G Pay</text>
    </svg>
  );
}

function PaymentPage() {
  const [method, setMethod] = useStatePAY("card");
  const [card, setCard] = useStatePAY({ name: "Alexander Hesketh-Pierce", number: "4242 4242 4242 4242", exp: "08 / 28", cvc: "•••" });
  const [billing, setBilling] = useStatePAY({ same: true });

  return (
    <>
      <NH.Navbar active="Events" />
      <section className="checkout">
        <div className="container">
          <div className="checkout__head">
            <span className="section-head__eyebrow">Checkout</span>
            <h1 className="checkout__title">Almost there.</h1>
          </div>
          <PayStepBar step={3} />

          <div className="checkout__grid">
            <form className="checkout__form" onSubmit={(e) => { e.preventDefault(); window.NHNav && window.NHNav("confirmation"); }}>
              <h2 className="checkout__form-title">Payment</h2>
              <p className="checkout__form-note">All transactions are encrypted and processed in pounds sterling. Tickets are released to your account immediately.</p>

              {/* Method tabs */}
              <div className="pm-row">
                <button type="button" className={"pm-tab" + (method === "card" ? " is-active" : "")} onClick={() => setMethod("card")}>
                  <span className="pm-tab__label">Card</span>
                  <span className="pm-tab__brands"><CardMark brand="visa" /><CardMark brand="mc" /><CardMark brand="amex" /></span>
                </button>
                <button type="button" className={"pm-tab" + (method === "apple" ? " is-active" : "")} onClick={() => setMethod("apple")}>
                  <ApplePayMark />
                </button>
                <button type="button" className={"pm-tab" + (method === "google" ? " is-active" : "")} onClick={() => setMethod("google")}>
                  <GooglePayMark />
                </button>
              </div>

              {method === "card" ? (
                <div className="pm-card-form">
                  <div className="field">
                    <label className="field__label">Name on card</label>
                    <input className="field__input" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                  </div>
                  <div className="field">
                    <label className="field__label">Card number</label>
                    <div className="field__input field__input--withicon">
                      <input value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} />
                      <span className="field__brand"><CardMark brand="visa" /></span>
                    </div>
                  </div>
                  <div className="checkout__form-row">
                    <div className="field">
                      <label className="field__label">Expiry</label>
                      <input className="field__input" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} placeholder="MM / YY" />
                    </div>
                    <div className="field">
                      <label className="field__label">CVC</label>
                      <input className="field__input" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} placeholder="•••" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="pm-wallet">
                  <div className="pm-wallet__icon">
                    {method === "apple" ? <ApplePayMark /> : <GooglePayMark />}
                  </div>
                  <p className="pm-wallet__copy">You'll be asked to confirm with {method === "apple" ? "Face ID or Touch ID" : "your Google account"} after pressing the button below.</p>
                </div>
              )}

              <div className="pm-divider"><span className="line" /><span className="diamond" /><span className="line" /></div>

              <h3 className="pm-sub-title">Billing address</h3>
              <label className="checkbox" onClick={() => setBilling({ ...billing, same: !billing.same })}>
                <span className="checkbox__box">{billing.same ? <IcChkPAY size={11} /> : null}</span>
                <span>Same as attendee email address</span>
              </label>
              {!billing.same ? (
                <>
                  <div className="field">
                    <label className="field__label">Street</label>
                    <input className="field__input" placeholder="22 Eaton Square" />
                  </div>
                  <div className="checkout__form-row">
                    <div className="field"><label className="field__label">City</label><input className="field__input" placeholder="London" /></div>
                    <div className="field"><label className="field__label">Postcode</label><input className="field__input" placeholder="SW1W 9DG" /></div>
                  </div>
                </>
              ) : null}

              <div className="pm-secure">
                <span className="pm-secure__lock" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>
                </span>
                Encrypted in transit · PCI DSS Level 1 · processed by Stripe
              </div>

              <div className="checkout__cta">
                <button type="button" className="btn btn--ghost" onClick={() => window.NHNav && window.NHNav("checkout")}>← Back to attendee</button>
                <button type="submit" className="btn btn--primary btn--lg">Pay £362.25</button>
              </div>
            </form>

            <aside className="summary">
              <div className="summary__head"><span className="section-head__eyebrow" style={{ margin: 0 }}>Order Summary</span></div>
              <div className="summary__event">
                <div className="summary__thumb" style={{ backgroundImage: "linear-gradient(135deg,#2a1f10,#5a4220,#1a1208)" }} />
                <div>
                  <div className="summary__event-title">Vienna Chamber Soloists</div>
                  <div className="summary__event-meta">Sat 14 Nov · 19:30 · Wigmore Hall</div>
                </div>
              </div>
              <div className="summary__rows">
                <div className="summary__row"><span>VIP × 2</span><span>£290.00</span></div>
                <div className="summary__row"><span>General × 1</span><span>£85.00</span></div>
              </div>
              <div className="summary__rows summary__rows--muted">
                <div className="summary__row"><span>Subtotal</span><span>£375.00</span></div>
                <div className="summary__row"><span>Booking fee</span><span>£18.75</span></div>
                <div className="summary__row"><span>Member discount</span><span>− £31.50</span></div>
              </div>
              <div className="summary__total"><span>Total</span><span className="gold">£362.25</span></div>
              <p className="summary__legal">Includes VAT · Tickets refundable up to 72 hours before event.</p>
            </aside>
          </div>
        </div>
      </section>
      <NH.Footer />
    </>
  );
}

window.NH = Object.assign(window.NH || {}, { PaymentPage });
