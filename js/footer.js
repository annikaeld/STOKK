import { openingHours } from "./openingHours.js";

function addFooter() {
  const footerElement = document.querySelector(".footer");

  footerElement.innerHTML = `
    <div class="footer-item" id="item-logo">
      <a href="index.html" aria-label="Til forsida">
        <img src="/pictures/stokk-logo-kvit.svg" alt="" class="bottom-logo">
      </a>
    </div>

    <div class="footer-item" id="item-social-media">
      <a href="https://www.facebook.com/stokk.org" aria-label="Facebook">
        <img src="/pictures/facebook.svg" alt="" class="social-media">
      </a>
      <a href="https://www.instagram.com/stordtindeogklatreklubb/" aria-label="Instagram">
        <img src="/pictures/instagram.svg" alt="" class="social-media">
      </a>
    </div>

    <div class="footer-item" id="item-opening-hours">
      ${openingHours()}
    </div>
  `;
}

export { addFooter };
