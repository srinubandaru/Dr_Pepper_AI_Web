export function initSocial(element) {
  element.innerHTML = `
    <div class="container social-container mt-xl">
      <div class="social-header">
        <h2 class="social-title">WE SEE YOU.</h2>
        <p class="social-desc">You bring the flavor, we bring the shine. Tag <strong>@DrPepper</strong> to be featured.</p>
        <button class="btn btn-secondary mt-3">Join the Culture</button>
      </div>
      <div class="social-grid">
         <div class="social-card glass"><div class="social-img bg-1"></div></div>
         <div class="social-card glass"><div class="social-img bg-2"></div></div>
         <div class="social-card glass"><div class="social-img bg-3"></div></div>
         <div class="social-card glass"><div class="social-img bg-4"></div></div>
      </div>
    </div>
  `;
}
