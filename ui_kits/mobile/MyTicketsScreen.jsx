/* global React, NHM */
const { PhoneFrame: PF3, TabBar: TB3, FauxQR } = NHM;

// Corner ornament — diagonal filigree
function Filigree() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M2 2 L 14 2 M2 2 L 2 14" />
      <path d="M5 5 L 10 5 M5 5 L 5 10" opacity="0.6" />
      <path d="M2 2 Q 6 6 10 10" opacity="0.4" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TicketStub({ ev }) {
  return (
    <div className="stub">
      <div className="stub__filigree stub__filigree--tl"><Filigree /></div>
      <div className="stub__filigree stub__filigree--br"><Filigree /></div>

      <div className="stub__top">
        <span className="stub__cat">{ev.cat}</span>
        <h3 className="stub__title">{ev.title}</h3>
        <div className="stub__meta">{ev.date}<br/>{ev.venue}</div>
      </div>

      <div className="stub__perf" />

      <div className="stub__bot">
        <div className="stub__qr"><FauxQR /></div>
        <div className="stub__qr-info">
          <div className="stub__qr-cell">
            <div className="stub__qr-label">Tier</div>
            <div className="stub__qr-value">{ev.tier}</div>
          </div>
          <div className="stub__qr-cell">
            <div className="stub__qr-label">Seat</div>
            <div className="stub__qr-value">{ev.seat}</div>
          </div>
          <div className="stub__qr-cell">
            <div className="stub__qr-label">Doors</div>
            <div className="stub__qr-value">{ev.doors}</div>
          </div>
        </div>
        <div className="stub__wordmark">Nuvira<span className="h">Hub</span></div>
      </div>
    </div>
  );
}

function WalletBtn({ label, icon }) {
  return (
    <button className="wallet-btn">
      {icon}
      {label}
    </button>
  );
}

function AppleWalletIc() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="6" width="18" height="14" rx="3" />
      <path d="M3 10h18" />
      <path d="M8 14h2" />
    </svg>
  );
}
function GooglePayIc() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="6" width="20" height="13" rx="2" />
      <path d="M2 10h20" />
      <circle cx="8" cy="15" r="1" fill="currentColor"/>
    </svg>
  );
}

function MyTicketsScreen() {
  return (
    <PF3 label="My Tickets">
      <div className="screen mt">
        <div className="mt__head">
          <h1 className="mt__title">My Tickets</h1>
          <a href="#" className="mt__brand" aria-label="NuviraHub"><img src="../../assets/logo-gold.png" alt="NuviraHub" /></a>
        </div>

        <TicketStub ev={{
          cat: "Music · Chamber",
          title: "Vienna Chamber Soloists",
          date: "Sat 14 Nov · 19:30",
          venue: "Wigmore Hall, London",
          tier: "VIP",
          seat: "B 14",
          doors: "19:00",
        }} />

        <div className="wallets">
          <WalletBtn label="Apple Wallet" icon={<AppleWalletIc />} />
          <WalletBtn label="Google Pay"   icon={<GooglePayIc />} />
        </div>
      </div>
      <TB3 active="Tickets" />
    </PF3>
  );
}

window.NHM = Object.assign(window.NHM || {}, { MyTicketsScreen });
