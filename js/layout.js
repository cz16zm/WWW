// Copyright 2026 QuantMethods
// Single-source header, navigation, footer, and shared page behaviors

(function () {
  const SITE_CONFIG = {
    brandName: "Quantitative Methods Software",
    brandHref: "index.html",
    navItems: [
      { label: "Home", href: "index.html" },
      { label: "Products", href: "Products.html" },
      { label: "About", href: "AboutUs.html" },
      { label: "FAQ", href: "FAQ.html" },
      { label: "Contact", href: "Contacts.html" }
    ],
    footerLinks: [
      { label: "Privacy Policy", href: "PrivacyPolicy.html" },
      { label: "Terms of Use", href: "TermsOfUse.html" }
    ]
  };

  function getCurrentPage() {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf("/") + 1);
    return file || "index.html";
  }

  function buildHeader(currentPage) {
    const navLinksHtml = SITE_CONFIG.navItems
      .map((item) => {
        const isCurrent = item.href.toLowerCase() === currentPage.toLowerCase();
        const activeClass = isCurrent ? ' class="active"' : "";
        const ariaCurrent = isCurrent ? ' aria-current="page"' : "";
        return `<li><a href="${item.href}"${activeClass}${ariaCurrent}>${item.label}</a></li>`;
      })
      .join("\n          ");

    return `
      <header>
        <div class="nav-container">
          <a href="${SITE_CONFIG.brandHref}" class="site-brand">${SITE_CONFIG.brandName}</a>
          <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="primary-navigation" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav id="primary-navigation" aria-label="Primary Navigation">
            <ul class="navigation-menu">
              ${navLinksHtml}
            </ul>
          </nav>
        </div>
      </header>
    `;
  }

  function buildFooter() {
    const year = new Date().getFullYear();
    const linksHtml = SITE_CONFIG.footerLinks
      .map((link) => `<a href="${link.href}">${link.label}</a>`)
      .join(" | ");

    return `
      <footer>
        <p>&copy; ${year} QuantMethods. All rights reserved. | ${linksHtml}</p>
      </footer>
    `;
  }

  function initMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-navigation");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  function initStatusBanner() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("status") === "success") {
      const banner = document.getElementById("success-banner");
      if (banner) {
        banner.style.display = "block";
        banner.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function mountLayout() {
    const currentPage = getCurrentPage();
    const headerHost = document.getElementById("site-header");
    const footerHost = document.getElementById("site-footer");

    if (headerHost) {
      headerHost.innerHTML = buildHeader(currentPage);
    } else {
      document.body.insertAdjacentHTML("afterbegin", buildHeader(currentPage));
    }

    if (footerHost) {
      footerHost.innerHTML = buildFooter();
    } else {
      document.body.insertAdjacentHTML("beforeend", buildFooter());
    }

    initMobileNav();
    initStatusBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountLayout);
  } else {
    mountLayout();
  }
})();