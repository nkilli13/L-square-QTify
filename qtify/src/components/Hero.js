import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Qtify introduction">
      <div className="hero-copy">
        <h1>
          100 Thousand Songs, ad-free
        </h1>
        <p className="hero-description">Over thousands of podcast episodes</p>
      </div>
      <div className="hero-art">
        <img src="/headphones.svg" alt="Headphones" />
      </div>
    </section>
  );
}

export default Hero;
