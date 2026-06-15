import moon from "../../assets/dashboard/moon.png";
import mountain from "../../assets/dashboard/mountain-hero.png";
import birds from "../../assets/dashboard/birds.png";

function Hero() {
  return (
    <section className="hero-grid">

      {/* LEFT CARD */}

      <div className="hero-content">

        <span className="hero-tag">
          GOOD EVENING, YASH
        </span>

        <h1 className="hero-title hero-font">
          Revenue is
          <br />
          accelerating.
        </h1>

        <div className="hero-growth">
          +18.4%
        </div>

        <p className="hero-description">
          You closed 23 deals this month and
          generated ₹52,48,920 in revenue.
        </p>

        <button className="hero-button">
          View full analytics →
        </button>

      </div>

      {/* CENTER CARD */}

      <div className="hero-scene-card">

        <div className="hero-scene-glow"></div>

        <img
          src={moon}
          alt="Moon"
          className="hero-moon"
        />

        <img
          src={mountain}
          alt="Mountain"
          className="hero-mountain"
        />

        <img
          src={birds}
          alt="Birds"
          className="hero-birds"
        />

        <div className="month-stats">

          <span>THIS MONTH</span>

          <h3>₹52,48,920</h3>

          <small>
            LAST MONTH ₹44,32,100
          </small>

        </div>

      </div>

    </section>
  );
}

export default Hero;