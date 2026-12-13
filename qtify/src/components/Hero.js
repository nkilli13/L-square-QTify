import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Qtify introduction">
      <div className="hero-copy">
        <p className="hero-eyebrow">Your sound, your space</p>
        <h1>
          100 Thousand Songs,
          <br />
          ad-free
          <br />
          Over thousands of podcast episodes
        </h1>
      </div>
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 180 140">
          <path className="hero-art__wave" d="M13 68c14-25 24-25 38 0s24 25 38 0 24-25 38 0 24 25 40 0" />
          <path className="hero-art__headband" d="M38 81V66a52 52 0 0 1 104 0v15" />
          <rect className="hero-art__ear" x="30" y="75" width="27" height="47" rx="13" />
          <rect className="hero-art__ear" x="123" y="75" width="27" height="47" rx="13" />
          <path className="hero-art__detail" d="M43 87v22m100-22v22" />
          <circle className="hero-art__dot" cx="90" cy="65" r="5" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
