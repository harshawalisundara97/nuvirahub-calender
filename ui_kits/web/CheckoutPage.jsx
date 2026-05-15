/* global React, NH, NHIcons */
const { useState: useStateCO } = React;
const { ICheck: IcCheck2 } = NHIcons;

function StepBar({ step }) {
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
              <div className="step__bubble">{done ? <IcCheck2 size={14} /> : idx}</div>
              <div className="step__label">{label}</div>
            </div>
            {i < steps.length - 1 ? <div className={"step__line" + (idx < step ? " is-done" : "")} /> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function CheckoutPage() {
  const [name, setName] = useStateCO("Alexander Hesketh-Pierce");
  const [email, setEmail] = useStateCO("alex@hesketh.co");
  const [phone, setPhone] = useStateCO("+44 7700 900 412");
  return (
    <>
      <NH.Navbar active="Events" />
      <section className="checkout">
        <div className="container">
          <div className="checkout__head">
            <span className="section-head__eyebrow">Checkout</span>
            <h1 className="checkout__title">Almost there.</h1>
          </div>
          <StepBar step={2} />
          <div className="checkout__grid">
            <form className="checkout__form" onSubmit={(e) => e.preventDefault()}>
              <h2 className="checkout__form-title">Attendee details</h2>
              <p className="checkout__form-note">Tickets will be issued to the lead attendee. ID may be requested at the door for Platinum tier.</p>

              <div className="field">
                <label className="field__label">Full name</label>
                <input className="field__input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="checkout__form-row">
                <div className="field">
                  <label className="field__label">Email</label>
                  <input className="field__input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="field">
                  <label className="field__label">Phone</label>
                  <input className="field__input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>

              <div className="field">
                <label className="field__label">Dietary &amp; access notes (optional)</label>
                <input className="field__input" placeholder="e.g. wheelchair seating, no shellfish" />
              </div>

              <label className="checkbox">
                <span className="checkbox__box"><IcCheck2 size={11} /></span>
                <span>Email me when similar evenings are scheduled</span>
              </label>

              <div className="checkout__cta">
                <button type="button" className="btn btn--ghost" onClick={() => window.NHNav && window.NHNav("event")}>← Back to tickets</button>
                <button className="btn btn--primary btn--lg" onClick={() => window.NHNav && window.NHNav("payment")}>Continue to Payment</button>
              </div>
            </form>

            <aside className="summary">
              <div className="summary__head">
                <span className="section-head__eyebrow" style={{ margin: 0 }}>Order Summary</span>
              </div>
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
              <div className="summary__total">
                <span>Total</span>
                <span className="gold">£362.25</span>
              </div>
              <p className="summary__legal">Includes VAT · Tickets refundable up to 72 hours before event.</p>
            </aside>
          </div>
        </div>
      </section>
      <NH.Footer />
    </>
  );
}

window.NH = Object.assign(window.NH || {}, { CheckoutPage });
