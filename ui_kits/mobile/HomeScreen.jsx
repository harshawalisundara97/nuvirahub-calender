/* global React, NHM */
const { MICal, MIPin, MISearch, PhoneFrame, TabBar } = NHM;

const FEAT = [
  { cat: "Music",      title: "Symphony Under the Stars",        date: "Sat 14 Nov · 19:30", img: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80'), linear-gradient(135deg,#2a1f10,#5a4220,#1a1208)" },
  { cat: "Gastronomy", title: "Ministry of Crab · Chef's Counter", date: "Fri 20 Nov · 20:00", img: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80'), linear-gradient(135deg,#1a0f0a,#3a2418,#0a0604)" },
  { cat: "Arts",       title: "Lunuganga at Dusk",                date: "Wed 25 Nov · 18:00", img: "url('https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=600&q=80'), linear-gradient(135deg,#2a1408,#6a3018,#1a0a04)" },
];

const NEAR = [
  { title: "Late Jazz · Park Street Mews",  loc: "Park Street · 1.2 km",    price: "LKR 6,500",  img: "url('https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=400&q=80'), linear-gradient(135deg,#0a0a14,#1a1a3a,#080812)" },
  { title: "Colombo Fashion Week · Salon",  loc: "Galle Face Hotel · 2.4 km", price: "LKR 18,500", img: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80'), linear-gradient(135deg,#1a1208,#4a3220,#221a10)" },
  { title: "Galle Test · Day Two Pavilion",  loc: "Galle Stadium · 116 km",   price: "LKR 14,000", img: "url('https://images.unsplash.com/photo-1551122089-4e3e72477432?auto=format&fit=crop&w=400&q=80'), linear-gradient(135deg,#1a1408,#4a3a20,#0a0804)" },
];

function FeatCard({ e }) {
  return (
    <a className="feat-card" href="#">
      <div className="feat-card__img" style={{ backgroundImage: e.img }}>
        <span className="feat-card__badge">{e.cat}</span>
      </div>
      <div className="feat-card__body">
        <h3 className="feat-card__title">{e.title}</h3>
        <span className="feat-card__meta"><MICal size={12} /> {e.date}</span>
      </div>
    </a>
  );
}

function NearRow({ e }) {
  return (
    <div className="near-row">
      <div className="near-row__thumb" style={{ backgroundImage: e.img }} />
      <div className="near-row__body">
        <div className="near-row__title">{e.title}</div>
        <div className="near-row__meta"><MIPin size={11} /> {e.loc}</div>
      </div>
      <div className="near-row__price">{e.price}</div>
    </div>
  );
}

function HomeScreen() {
  return (
    <PhoneFrame label="Home">
      <div className="screen home">
        <div className="home__top">
          <a href="#" className="home__brand" aria-label="NuviraHub">
            <img src="../../assets/logo-gold.png" alt="NuviraHub" />
          </a>
          <div className="home__avatar" />
        </div>
        <div className="home__greet-line">
          <div className="home__greet-hi">Good Evening,</div>
          <div className="home__greet-name">Alex</div>
        </div>

        <div className="m-search">
          <MISearch size={16} />
          <input placeholder="Search events, venues, performers" />
        </div>

        <div className="home__pillgap">
          <div className="m-pillrow">
            <span className="m-pill is-active">All</span>
            <span className="m-pill">Music</span>
            <span className="m-pill">Arts</span>
            <span className="m-pill">Gastronomy</span>
            <span className="m-pill">Sports</span>
          </div>
        </div>

        <div className="home__divider" style={{ marginBottom: 14 }}>
          <div className="section-rule">
            <span className="line" />
            <span className="diamond" />
            <span className="label">November</span>
            <span className="diamond" />
            <span className="line" />
          </div>
        </div>

        <div className="m-section-head">
          <h2 className="m-section-head__title">Featured</h2>
          <a className="m-section-head__link" href="#">View all →</a>
        </div>
        <div className="home__rail">
          {FEAT.map((e) => <FeatCard key={e.title} e={e} />)}
        </div>

        <div className="m-section-head" style={{ marginTop: 30 }}>
          <h2 className="m-section-head__title">Near You</h2>
          <a className="m-section-head__link" href="#">Map view →</a>
        </div>
        <div className="near">
          {NEAR.map((e) => <NearRow key={e.title} e={e} />)}
        </div>
      </div>
      <TabBar active="Home" />
    </PhoneFrame>
  );
}

window.NHM = Object.assign(window.NHM || {}, { HomeScreen });
