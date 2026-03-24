import './style.css';
import './components/Hero.css';
import './components/Carousel.css';
import './components/Brand.css';
import './components/Promo.css';
import './components/Locator.css';
import './components/Social.css';
import './components/Perks.css';
import './components/Footer.css';

import { initHeader } from './components/Header.js';
import { initHero } from './components/Hero.js';
import { initCarousel } from './components/Carousel.js';
import { initBrand } from './components/Brand.js';
import { initPromo } from './components/Promo.js';
import { initLocator } from './components/Locator.js';
import { initSocial } from './components/Social.js';
import { initPerks } from './components/Perks.js';
import { initFooter } from './components/Footer.js';

document.querySelector('#app').innerHTML = `
  <header id="site-header"></header>
  
  <main id="main-content">
    <section id="hero-section"></section>
    <section id="carousel-section"></section>
    <section id="brand-section"></section>
    <section id="promo-section"></section>
    <section id="locator-section"></section>
    <section id="social-section"></section>
    <section id="perks-section"></section>
  </main>

  <nav class="mobile-nav-bar glass">
    <a href="#" class="nav-icon" style="text-align:center; font-size:1.5rem; text-decoration:none;"><br><span style="font-size:0.75rem; text-transform:uppercase; font-family:var(--font-heading);">Home</span></a>
    <a href="#carousel-section" class="nav-icon" style="text-align:center; font-size:1.5rem; text-decoration:none;">💧<br><span style="font-size:0.75rem; text-transform:uppercase; font-family:var(--font-heading);">Flavors</span></a>
    <a href="#perks-section" class="nav-icon" style="text-align:center; font-size:1.5rem; text-decoration:none;">🎁<br><span style="font-size:0.75rem; text-transform:uppercase; font-family:var(--font-heading);">Perks</span></a>
    <a href="#locator-section" class="nav-icon" style="text-align:center; font-size:1.5rem; text-decoration:none;">📍<br><span style="font-size:0.75rem; text-transform:uppercase; font-family:var(--font-heading);">Find</span></a>
  </nav>

  <footer id="site-footer"></footer>
`;

// Hydrate components
initHeader(document.getElementById('site-header'));
initHero(document.getElementById('hero-section'));
initCarousel(document.getElementById('carousel-section'));
initBrand(document.getElementById('brand-section'));
initPromo(document.getElementById('promo-section'));
initLocator(document.getElementById('locator-section'));
initSocial(document.getElementById('social-section'));
initPerks(document.getElementById('perks-section'));
initFooter(document.getElementById('site-footer'));
