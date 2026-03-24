export function initHeader(element) {
  element.innerHTML = `
    <div class="container header-inner">
      <div class="logo">Dr Pepper</div>
      <nav class="desktop-nav">
        <a href="#flavors">Flavors</a>
        <a href="#perks">Pepper Perks</a>
        <a href="#community">Community</a>
        <a href="#merch">Merch</a>
      </nav>
      <div class="header-actions">
        <button class="btn btn-primary" style="padding: 0.75rem 1.5rem; font-size: 1rem;">Find Near You</button>
      </div>
    </div>
  `;
}
