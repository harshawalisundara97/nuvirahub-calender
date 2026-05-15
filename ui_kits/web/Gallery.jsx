/* global React */

// Photo gallery — asymmetric 5-tile mosaic that sits above the hero.
// Tiles are tonal gradients (no real photography supplied yet); swap
// the `image` field for a real URL and the gradient drops out.

const GALLERY = [
  {
    cat: "Music",
    title: "Vienna Chamber Soloists",
    sub: "Wigmore Hall · Sat 14 Nov",
    image: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=900&q=80'), linear-gradient(135deg, #2a1f10 0%, #5a4220 45%, #1a1208 100%)",
  },
  {
    cat: "Gastronomy",
    title: "Twelve-Course · Vasseur",
    sub: "Le Cellier · Fri 20 Nov",
    image: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80'), linear-gradient(135deg, #1a0f0a 0%, #3a2418 60%, #0a0604 100%)",
  },
  {
    cat: "Arts",
    title: "Rothko · Private Viewing",
    sub: "Royal Academy · Wed 25 Nov",
    image: "url('https://images.unsplash.com/photo-1577720643272-265f09367456?auto=format&fit=crop&w=900&q=80'), linear-gradient(135deg, #2a1408 0%, #6a3018 55%, #1a0a04 100%)",
  },
  {
    cat: "Fashion",
    title: "Atelier Versailles",
    sub: "Claridge's · Sun 29 Nov",
    image: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'), linear-gradient(135deg, #1a1208 0%, #4a3220 60%, #221a10 100%)",
  },
  {
    cat: "Jazz",
    title: "Late Jazz · Blue Note",
    sub: "Ronnie Scott's · Thu 03 Dec",
    image: "url('https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80'), linear-gradient(135deg, #0a0a14 0%, #1a1a3a 50%, #080812 100%)",
  },
];

function GalleryTile({ tile, className }) {
  return (
    <a href="#" className={"gtile " + (className || "")} aria-label={tile.title}>
      <div className="gtile__img" style={{ backgroundImage: tile.image }} />
    </a>
  );
}

function Gallery() {
  // Duplicate the set so we can advance through one full loop and reset invisibly.
  const loop = [...GALLERY, ...GALLERY];
  const tileW = 320 + 18; // tile width + gap
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI((v) => v + 1), 3000);
    return () => clearInterval(t);
  }, []);
  // Reset to 0 instantly when we've passed one full set (jumps invisibly because tile #N == tile #0)
  const wrapped = i % GALLERY.length;
  const offset = wrapped * tileW;
  // When we've just wrapped back to 0, drop the transition so the snap-back is invisible
  const isSnap = i !== 0 && wrapped === 0;
  return (
    <section className="gallery">
      <div className="gallery__track">
        <div
          className="gallery__strip"
          style={{
            transform: `translate3d(-${offset}px, 0, 0)`,
            transition: isSnap ? "none" : "transform 900ms cubic-bezier(0.22, 0.61, 0.36, 1)",
          }}
        >
          {loop.map((t, idx) => <GalleryTile key={idx} tile={t} />)}
        </div>
      </div>
    </section>
  );
}

window.NH = Object.assign(window.NH || {}, { Gallery });
