export function initHero(element) {
  element.innerHTML = `
    <div class="hero-container container">
      <div class="hero-content">
        <h1 class="hero-title">THE NEW CRAVE <br/><span class="text-accent">IS HERE.</span></h1>
        <p class="hero-subtitle">Zero sugar. Zero compromise on the 23-flavor taste you love. Our signature bite is back and bolder than ever.</p>
        <div class="hero-actions">
          <button class="btn btn-primary">Grab A 12-Pack</button>
          <button class="btn btn-secondary">Watch The Film</button>
        </div>
        <div class="social-proof-tag">
          <span class="pulse-dot"></span> Already claimed by 50,000 fans today.
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-can-wrapper">
          <img src="./images/hero_can.png" alt="Dr Pepper Zero Sugar" class="hero-can" />
        </div>
      </div>
    </div>
  `;
}
