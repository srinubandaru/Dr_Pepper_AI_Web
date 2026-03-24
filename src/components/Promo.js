export function initPromo(element) {
  element.innerHTML = `
    <div class="promo-container container glass mt-xl">
      <div class="promo-content">
        <div class="promo-badge">Limited Time Drop</div>
        <h2 class="promo-title">HERE FOR A GOOD TIME. <br/>NOT A LONG TIME.</h2>
        <p class="promo-text">The highly anticipated Dark Berry vault is officially open. Available in select zip codes for the next 72 hours.</p>
        <div class="countdown-timer">
          <div class="time-box"><span>72</span><small>HRS</small></div>
          <div class="time-box"><span>45</span><small>MINS</small></div>
          <div class="time-box"><span>12</span><small>SECS</small></div>
        </div>
        <button class="btn btn-primary locate-btn-promo">Find It Before It's Gone</button>
      </div>
      <div class="promo-visual">
         <div class="dark-berry-orb"></div>
      </div>
    </div>
  `;
}
