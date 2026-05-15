/* global React, NHM */
const { MICal: MIC2, MIPin: MIP2, MIBack, MIShare, PhoneFrame: PF2 } = NHM;

function PerfChip({ name, img }) {
  return (
    <div className="ed__perf">
      <div className="ed__perf-avatar" style={{ backgroundImage: img }} />
      <div className="ed__perf-name">{name}</div>
    </div>
  );
}

function TierCard({ name, sub, price, status, statusKind }) {
  return (
    <div className="ed__tier">
      <div>
        <div className="ed__tier-name">{name}</div>
        <div className="ed__tier-sub">{sub}</div>
      </div>
      <div className="ed__tier-right">
        <div className="ed__tier-price">{price}</div>
        <span className={"ed__tier-pill ed__tier-pill--" + statusKind}>
          <span className="dot" /> {status}
        </span>
      </div>
    </div>
  );
}

function EventDetailScreen() {
  return (
    <PF2 label="Event Detail">
      <div className="screen ed">
        <div className="ed__hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80'), linear-gradient(135deg,#2a1f10 0%,#5a4220 50%,#1a1208 100%)" }}>
          <div className="ed__hero-scrim" />
          <div className="ed__hero-actions">
            <div className="ed__icon-btn"><MIBack size={18} /></div>
            <div className="ed__icon-btn"><MIShare size={16} /></div>
          </div>
        </div>

        <div className="ed__body">
          <span className="ed__badge">Music · Chamber</span>
          <h1 className="ed__title">Vienna Chamber Soloists</h1>
          <div className="ed__meta">
            <div className="ed__meta-row"><MIC2 size={14} /> Sat 14 Nov · 19:30</div>
            <div className="ed__meta-row"><MIP2 size={14} /> Wigmore Hall, London</div>
          </div>

          <div className="ed__section-eyebrow">Performers</div>
          <div className="ed__perfs">
            <PerfChip name="Hélène Grimaud"     img="linear-gradient(135deg,#3a2814,#1a1208)" />
            <PerfChip name="Quartetto Milano"   img="linear-gradient(135deg,#2a1a10,#0a0604)" />
            <PerfChip name="Marcus Vale"         img="linear-gradient(135deg,#3a2a18,#1a0e06)" />
            <PerfChip name="Ines Aubert"         img="linear-gradient(135deg,#2a1808,#0a0402)" />
            <PerfChip name="Edward Lin"          img="linear-gradient(135deg,#2a1a0e,#0a0604)" />
          </div>

          <div className="ed__section-eyebrow">About</div>
          <p className="ed__desc">A programme of late Schubert and Brahms, delivered in the intimacy Wigmore Hall reserves for chamber music. Champagne reception from 18:30; doors at 19:00. Members receive a digital recording one week after the concert.</p>

          <div className="ed__section-eyebrow">Tickets</div>
          <div className="ed__tiers">
            <TierCard name="General"  sub="Centre stalls"        price="£85"  status="Available" statusKind="avail" />
            <TierCard name="VIP"      sub="Balcony · drink incl." price="£145" status="Limited"   statusKind="lim" />
            <TierCard name="Platinum" sub="Box · meet & greet"    price="£285" status="2 left"    statusKind="lim" />
          </div>
        </div>

        <div className="ed__buybar">
          <div className="ed__buybar-price">
            <small>From</small>
            <strong>£85</strong>
          </div>
          <button className="ed__buybar-btn">Get Tickets</button>
        </div>
      </div>
    </PF2>
  );
}

window.NHM = Object.assign(window.NHM || {}, { EventDetailScreen });
