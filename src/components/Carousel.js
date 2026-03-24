export function initCarousel(element) {
  element.innerHTML = `
    <div class="carousel-container">
      <div class="carousel-header container">
        <h2 class="carousel-title">FIND YOUR FLAVOR.</h2>
        <button class="btn btn-secondary btn-sm" style="padding: 0.75rem 1.5rem; font-size: 1rem;">Shop All</button>
      </div>
      
      <div class="carousel-track-wrapper">
        <div class="carousel-track" id="product-track">
          
          <div class="product-card glass">
            <div class="product-image-container">
              <img src="./images/core_can.png" alt="Dr Pepper Original" class="product-image" />
            </div>
            <div class="product-details">
              <h3>Original</h3>
              <p>The 23-flavor mystery that started it all.</p>
              <button class="btn btn-primary locate-btn">Find Near You</button>
            </div>
          </div>
          
          <div class="product-card glass">
            <div class="product-image-container">
              <img src="./images/hero_can.png" alt="Dr Pepper Zero Sugar" class="product-image" />
            </div>
            <div class="product-details">
              <h3>Zero Sugar</h3>
              <p>Zero compromise on the 23-flavor taste you love.</p>
              <button class="btn btn-primary locate-btn">Find Near You</button>
            </div>
          </div>

          <div class="product-card glass">
            <div class="product-image-container">
              <img src="./images/core_can.png" alt="Dr Pepper Cherry" class="product-image" style="filter: hue-rotate(-20deg);" />
            </div>
            <div class="product-details">
              <h3>Cherry</h3>
              <p>A smoother, sweeter twist on the classic.</p>
              <button class="btn btn-primary locate-btn">Find Near You</button>
            </div>
          </div>
          
           <div class="product-card glass">
            <div class="product-image-container">
              <img src="./images/core_can.png" alt="Strawberries & Cream" class="product-image" style="filter: hue-rotate(280deg);" />
            </div>
            <div class="product-details">
              <h3>Strawberries & Cream</h3>
              <p>The sweet new crave. Here for a good time.</p>
              <button class="btn btn-primary locate-btn">Find Near You</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  `;

  // Drag to scroll functionality
  const track = element.querySelector('#product-track');
  let isDown = false;
  let startX;
  let scrollLeft;

  track.addEventListener('mousedown', (e) => {
    isDown = true;
    track.classList.add('active');
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  
  track.addEventListener('mouseleave', () => {
    isDown = false;
    track.classList.remove('active');
  });
  
  track.addEventListener('mouseup', () => {
    isDown = false;
    track.classList.remove('active');
  });
  
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    track.scrollLeft = scrollLeft - walk;
  });
}
