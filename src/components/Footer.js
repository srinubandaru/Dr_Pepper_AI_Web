export function initFooter(element) {
  element.innerHTML = `
    <div class="footer-container">
      <div class="container footer-layout">
        <div class="footer-brand">
          <h2 class="logo">Dr Pepper</h2>
          <div class="footer-apps mt-4" style="margin-top: 2rem;">
             <button class="btn btn-secondary btn-sm" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Download on iOS</button>
             <button class="btn btn-secondary btn-sm" style="margin-left: 0.5rem; padding: 0.5rem 1rem; font-size: 0.85rem;">Android App</button>
          </div>
        </div>
        <div class="footer-links">
          <div class="link-column">
            <h4>Explore</h4>
            <a href="#">Products</a>
            <a href="#">About Us</a>
            <a href="#">Recipes</a>
            <a href="#">Merch</a>
          </div>
          <div class="link-column">
            <h4>Support</h4>
            <a href="#">Contact Us</a>
            <a href="#">FAQ</a>
            <a href="#">Locator</a>
          </div>
          <div class="link-column">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom container">
        <p>&copy; 2026 Dr Pepper/Seven Up, Inc. All Rights Reserved.</p>
      </div>
    </div>
  `;
}
