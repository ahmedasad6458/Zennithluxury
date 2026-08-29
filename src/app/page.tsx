const markers = ["01", "02", "03", "04"];

function CrownMark() {
  return (
    <svg
      aria-hidden="true"
      className="crown-mark"
      viewBox="0 0 48 48"
      fill="none"
    >
      <circle cx="24" cy="24" r="20.5" stroke="currentColor" />
      <path d="M15 28h18M18 20l6 8 6-8" stroke="currentColor" />
      <circle cx="15" cy="18" r="1.5" fill="currentColor" />
      <circle cx="24" cy="16" r="1.5" fill="currentColor" />
      <circle cx="33" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="grain" />

      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Zennith home">
          <CrownMark />
          <span>Zennith</span>
        </a>
        <div className="nav-links">
          <a href="#collection">Collection</a>
          <a href="#craft">Our craft</a>
        </div>
        <a className="appointment-link" href="mailto:concierge@zennith.com">
          Private appointment
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Geneva · Since 1865</p>
          <h1>
            Time,
            <span>considered.</span>
          </h1>
          <p className="intro">
            Mechanical watches composed for those who understand that true
            luxury never needs to announce itself.
          </p>
          <a className="discover" href="#collection">
            <span>Discover the collection</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="watch-stage" aria-label="Zennith Nocturne timepiece">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="watch-shadow" />
          <div className="watch-strap strap-top" />
          <div className="watch-strap strap-bottom" />
          <div className="watch-case">
            <div className="watch-bezel">
              <div className="watch-face">
                {markers.map((marker, index) => (
                  <span
                    className={`marker marker-${index + 1}`}
                    key={marker}
                  >
                    {marker}
                  </span>
                ))}
                <span className="watch-brand">Zennith</span>
                <span className="watch-city">Genève</span>
                <span className="hand hand-hour" />
                <span className="hand hand-minute" />
                <span className="pin" />
              </div>
            </div>
            <div className="crown" />
          </div>
          <p className="edition">Nocturne No. 07</p>
        </div>

        <div className="hero-index" aria-hidden="true">
          <span>01</span>
          <i />
          <span>04</span>
        </div>
      </section>

      <section className="collection" id="collection">
        <p className="section-label">The Nocturne Collection</p>
        <div className="collection-grid">
          <h2>Built slowly.<br />Kept forever.</h2>
          <div className="collection-copy">
            <p>
              Every Nocturne is assembled and regulated by one watchmaker. A
              restrained silhouette holds 214 hand-finished components and a
              movement designed to outlast its first owner.
            </p>
            <a href="mailto:concierge@zennith.com">Request the private catalogue</a>
          </div>
        </div>
      </section>

      <section className="craft" id="craft">
        <div>
          <span>72</span>
          <p>hours of power reserve</p>
        </div>
        <div>
          <span>214</span>
          <p>individually finished parts</p>
        </div>
        <div>
          <span>5</span>
          <p>years of atelier warranty</p>
        </div>
      </section>
    </main>
  );
}
