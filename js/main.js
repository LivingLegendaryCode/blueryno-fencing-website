/* main.js - Blue Ryno Fencing
   Clean version: no duplicate listeners, safe checks everywhere.
*/
(() => {
  "use strict";

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Navigation ----------
  function initNavigation() {
    const navToggle = $(".nav-toggle");
    const navLinks = $(".nav-links");

    if (!navToggle || !navLinks) return;

    // Toggle mobile menu
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navLinks.classList.toggle("active");

      // Keep aria-expanded accurate (for accessibility)
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("active")) return;
      if (navToggle.contains(e.target) || navLinks.contains(e.target)) return;

      navLinks.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });

    // Highlight current page link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    $$(".nav-links a").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) link.classList.add("active");
      else link.classList.remove("active");
    });
  }

  // ---------- Lightbox (Gallery) ----------
  function initLightbox() {
    const images = $$(".gallery-image");
    if (images.length === 0) return;

    // Create lightbox container once
    const lightbox = document.createElement("div");
    lightbox.id = "lightbox";
    lightbox.innerHTML = `
      <div class="lightbox-content" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous image">&lt;</button>
        <img src="" alt="Gallery Image">
        <button class="lightbox-next" aria-label="Next image">&gt;</button>
      </div>
    `;
    document.body.appendChild(lightbox);

    const imgEl = $("img", lightbox);
    const closeBtn = $(".lightbox-close", lightbox);
    const prevBtn = $(".lightbox-prev", lightbox);
    const nextBtn = $(".lightbox-next", lightbox);

    let currentIndex = 0;

    function openAt(index) {
      currentIndex = (index + images.length) % images.length;
      imgEl.src = images[currentIndex].src;
      imgEl.alt = images[currentIndex].alt || "Gallery Image";
      lightbox.classList.add("active");
    }

    function close() {
      lightbox.classList.remove("active");
    }

    function navigate(dir) {
      openAt(currentIndex + dir);
    }

    // Open on image click
    images.forEach((image, idx) => {
      image.addEventListener("click", () => openAt(idx));
    });

    // Buttons
    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => navigate(-1));
    nextBtn.addEventListener("click", () => navigate(1));

    // Close when clicking outside the content
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    // Keyboard support
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("active")) return;

      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    });
  }

  // ---------- Bootstrap Tooltips/Popovers (optional) ----------
  function initBootstrapEnhancements() {
    // Only run if bootstrap JS is present
    if (typeof window.bootstrap === "undefined") return;

    // Tooltips
    const tooltipEls = $$('[data-bs-toggle="tooltip"]');
    tooltipEls.forEach((el) => new window.bootstrap.Tooltip(el));

    // Popovers
    const popoverEls = $$('[data-bs-toggle="popover"]');
    popoverEls.forEach((el) => new window.bootstrap.Popover(el));
  }

  // ---------- Lazy Loading Images ----------
  function initLazyLoading() {
    // If browser supports native lazy loading, just set it for all images
    $$("img").forEach((img) => {
      if (!img.hasAttribute("loading")) img.loading = "lazy";
    });
  }

  // ---------- Back to Top Button ----------
  function initBackToTop() {
    const btn = document.createElement("button");
    btn.id = "back-to-top";
    btn.type = "button";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = "↑";
    document.body.appendChild(btn);

    function onScroll() {
      if (window.scrollY > 300) btn.classList.add("visible");
      else btn.classList.remove("visible");
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- Init ----------
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initLazyLoading();
    initLightbox();
    initBootstrapEnhancements();
    initBackToTop();
  });
})();

/* ==========================================================
   WEATHER API (DISABLED – REMOVE OR REFACTOR LATER)

   This code was originally intended to fetch weather data
   using a third-party Weather API.

   Why it is disabled:
   - `process.env.WEATHER_API_KEY` does NOT work in browser JS
   - Browsers cannot securely store API keys
   - This code will only work after moving API calls to a backend
     (Node / Express / Serverless function)

   Current solution:
   - The Tomorrow.io embedded weather widget is used instead
     (see index.html)

   To re-enable in the future:
   1. Create a backend endpoint (ex: /api/weather)
   2. Store WEATHER_API_KEY on the server
   3. Call the endpoint from main.js using fetch()

   Safe to delete once backend is implemented.
   ========================================================== */

/*
const API_KEY = process.env.WEATHER_API_KEY;
const API_HOST = 'weather-api167.p.rapidapi.com';

document.getElementById('check-weather')?.addEventListener('click', function () {
  const date = document.getElementById('installation-date')?.value;
  const location = document.getElementById('location')?.value;
  const weatherResult = document.getElementById('weather-result');

  if (!date || !location || !weatherResult) return;

  weatherResult.textContent = 'Checking weather...';

  const apiUrl = `https://weather-api167.p.rapidapi.com/api/weather/forecast?place=${encodeURIComponent(location)}&cnt=3&units=standard&type=three_hour&mode=json&lang=en`;

  fetch(apiUrl, {
    headers: {
      'x-rapidapi-key': API_KEY,
      'x-rapidapi-host': API_HOST,
      'Accept': 'application/json'
    }
  })
    .then(res => res.json())
    .then(data => {
      const forecast = data?.forecast?.[0];
      if (!forecast) {
        weatherResult.textContent = 'Weather data not available.';
        return;
      }

      weatherResult.innerHTML = `
        <strong>Weather Forecast</strong><br>
        Temperature: ${forecast.temp}°F<br>
        Conditions: ${forecast.description}<br>
        Precipitation: ${forecast.precipitation}%
      `;
    })
    .catch(() => {
      weatherResult.textContent = 'Error fetching weather data.';
    });
});
*/
