export function initLocator(element) {
  element.innerHTML = `
    <div class="locator-container">
      <div class="container locator-layout">
        <div class="locator-sidebar glass">
          <h2 class="locator-title">CRAVING IT NOW?</h2>
          <p class="locator-desc">Find your favorite flavor at a nearby retailer or get it delivered in minutes.</p>
          
          <div class="locator-search">
            <input type="text" placeholder="Enter Zip Code or City" class="zip-input" />
            <button class="btn btn-primary zip-btn">Search</button>
          </div>
          <button class="detect-location-btn">📍 Auto-detect location</button>

          <div class="retailer-list">
             <div class="retailer-item">
               <div class="retailer-info">
                 <h4>Target</h4>
                 <p>In Stock • 1.2 miles away</p>
               </div>
               <button class="btn btn-secondary btn-sm">Directions</button>
             </div>
             <div class="retailer-item">
               <div class="retailer-info">
                 <h4>Instacart</h4>
                 <p class="delivery-text">Delivery • ~30 mins</p>
               </div>
               <button class="btn btn-primary btn-sm">Order Now</button>
             </div>
          </div>
        </div>
        
        <div class="locator-map glass">
          <div class="map-placeholder">
             <div class="map-pin pin-1"></div>
             <div class="map-pin pin-2 active-pin"></div>
             <div class="map-pin pin-3"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}
