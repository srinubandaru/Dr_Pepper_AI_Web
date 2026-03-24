export function initPerks(element) {
  element.innerHTML = `
    <div class="perks-container container glass mt-xl">
      <div class="perks-content">
        <h2 class="perks-title">REWARD YOUR THIRST.</h2>
        <p class="perks-desc">Earn points every time you sip. Unlock exclusive merch, limited drops, and epic experiences.</p>
        <form class="perks-form" onsubmit="event.preventDefault()">
          <input type="email" placeholder="Enter your email" class="perks-input" required />
          <button type="submit" class="btn btn-primary">Join Pepper Perks</button>
        </form>
        <p class="perks-legal mt-3"><small>By joining, you agree to our Terms and Privacy Policy. 50 bonus points applied instantly.</small></p>
      </div>
    </div>
  `;
}
