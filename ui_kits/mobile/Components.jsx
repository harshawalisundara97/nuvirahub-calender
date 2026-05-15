/* global React */

// Shared mobile primitives & icons

const MIcon = ({ size = 18, sw = 1.5, fill = "none", stroke = "currentColor", children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const MICal    = (p) => <MIcon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></MIcon>;
const MIPin    = (p) => <MIcon {...p}><path d="M12 21s-7-7-7-12a7 7 0 0114 0c0 5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></MIcon>;
const MISearch = (p) => <MIcon {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></MIcon>;
const MIBack   = (p) => <MIcon {...p}><path d="M15 18l-6-6 6-6"/></MIcon>;
const MIShare  = (p) => <MIcon {...p}><path d="M4 12v7h16v-7M16 6l-4-4-4 4M12 2v14"/></MIcon>;
const MIHome   = (p) => <MIcon {...p}><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7H10v7H6a2 2 0 01-2-2z"/></MIcon>;
const MIDisc   = (p) => <MIcon {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></MIcon>;
const MITix    = (p) => <MIcon {...p}><path d="M3 9a2 2 0 002-2V5h14v2a2 2 0 000 4v6a2 2 0 00-2 2H5v-2a2 2 0 000-4V9z"/><path d="M10 5v14"/></MIcon>;
const MIUser   = (p) => <MIcon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></MIcon>;
const MIWifi   = (p) => <MIcon vb="0 0 18 12" {...p}><path d="M1 4a14 14 0 0116 0M3.5 7a10 10 0 0111 0M6 10a6 6 0 016 0" fill="none" stroke="currentColor" strokeWidth="1.6"/></MIcon>;

// Status bar — left = time, right = signal/wifi/battery
function StatusBar({ time = "9:41" }) {
  return (
    <div className="statusbar">
      <span>{time}</span>
      <span className="statusbar__icons">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true">
          <rect x="0"  y="7" width="3" height="4" rx="0.5" fill="currentColor"/>
          <rect x="4"  y="5" width="3" height="6" rx="0.5" fill="currentColor"/>
          <rect x="8"  y="3" width="3" height="8" rx="0.5" fill="currentColor"/>
          <rect x="12" y="0" width="3" height="11" rx="0.5" fill="currentColor"/>
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true">
          <path d="M1 4a14 14 0 0114 0M3 6a10 10 0 0110 0M5 8a6 6 0 016 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <circle cx="8" cy="10" r="1" fill="currentColor"/>
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="currentColor" opacity="0.5"/>
          <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor"/>
          <rect x="23.5" y="4" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.5"/>
        </svg>
      </span>
    </div>
  );
}

function PhoneFrame({ label, children }) {
  return (
    <div>
      <div className="phone">
        <div className="phone__notch" />
        <StatusBar />
        {children}
        <div className="home-indicator" />
      </div>
      {label ? <div className="phone-label">{label}</div> : null}
    </div>
  );
}

function TabBar({ active = "Home" }) {
  const tabs = [
    { k: "Home", Ic: MIHome },
    { k: "Discover", Ic: MIDisc },
    { k: "Tickets", Ic: MITix },
    { k: "Profile", Ic: MIUser },
  ];
  return (
    <div className="tabbar">
      {tabs.map(({ k, Ic }) => (
        <div key={k} className={"tab" + (k === active ? " is-active" : "")}>
          <Ic size={22} />
          <span>{k}</span>
        </div>
      ))}
    </div>
  );
}

// Faux QR code grid
function FauxQR() {
  // deterministic pseudorandom pattern
  const cells = [];
  let seed = 7;
  for (let i = 0; i < 21 * 21; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    cells.push(seed % 100 < 48);
  }
  // force the three positioning markers
  const isCorner = (r, c) => (
    (r < 7 && c < 7) || (r < 7 && c >= 14) || (r >= 14 && c < 7)
  );
  return (
    <svg viewBox="0 0 21 21" shapeRendering="crispEdges">
      <rect width="21" height="21" fill="#F5F0E8" />
      {cells.map((on, i) => {
        const r = Math.floor(i / 21);
        const c = i % 21;
        if (isCorner(r, c)) return null;
        if (!on) return null;
        return <rect key={i} x={c} y={r} width="1" height="1" fill="#0E0E0E" />;
      })}
      {/* finder patterns */}
      {[[0, 0], [0, 14], [14, 0]].map(([y, x], i) => (
        <g key={i}>
          <rect x={x} y={y} width="7" height="7" fill="#0E0E0E" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#F5F0E8" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0E0E0E" />
        </g>
      ))}
    </svg>
  );
}

window.NHM = { MIcon, MICal, MIPin, MISearch, MIBack, MIShare, MIHome, MIDisc, MITix, MIUser, StatusBar, PhoneFrame, TabBar, FauxQR };
