/**
 * Luma Home — main.js
 * Progressive enhancement only: all content is present in the HTML without JS.
 * Implements C-CLIENT-INTERACTIONS@1.
 */
(function () {
  "use strict";

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("primary-nav");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    // Close on link click
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    // Close on Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------- Category filter ---------- */
  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-filter]")
  );
  var productCards = Array.prototype.slice.call(
    document.querySelectorAll("[data-product]")
  );

  function applyFilter(category) {
    productCards.forEach(function (card) {
      var match = category === "all" || card.getAttribute("data-category") === category;
      card.classList.toggle("is-hidden", !match);
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var category = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilter(category);
    });
  });

  /* ---------- Add to bag ---------- */
  var cartCountEl = document.querySelector("[data-cart-count]");
  var toast = document.querySelector("[data-toast]");
  var cartCount = 0;
  var toastTimer = null;

  function showToast() {
    if (!toast) return;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
    button.addEventListener("click", function () {
      cartCount += 1;
      if (cartCountEl) cartCountEl.textContent = String(cartCount);
      showToast();
    });
  });

  /* ---------- Wishlist ---------- */
  var WISHLIST_KEY = "luma-wishlist";
  var wishlistToggles = Array.prototype.slice.call(
    document.querySelectorAll("[data-wishlist-toggle]")
  );
  var wishlistCountEl = document.querySelector("[data-wishlist-count]");

  function readWishlist() {
    try {
      var raw = window.localStorage.getItem(WISHLIST_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function writeWishlist(items) {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
    } catch (err) {
      /* Storage unavailable (e.g. private mode): keep in-memory state for this session. */
    }
  }

  var wishlist = readWishlist();

  function isSaved(id) {
    return wishlist.indexOf(id) !== -1;
  }

  function updateWishlistCount() {
    if (wishlistCountEl) wishlistCountEl.textContent = String(wishlist.length);
  }

  function renderWishlistToggle(button) {
    var id = button.getAttribute("data-wishlist-id");
    var name = button.getAttribute("data-wishlist-name") || "item";
    var saved = isSaved(id);
    button.setAttribute("aria-pressed", saved ? "true" : "false");
    button.setAttribute(
      "aria-label",
      saved ? "Remove " + name + " from wishlist" : "Save " + name + " to wishlist"
    );
  }

  function renderWishlist() {
    wishlistToggles.forEach(renderWishlistToggle);
    updateWishlistCount();
  }

  wishlistToggles.forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.getAttribute("data-wishlist-id");
      if (!id) return;
      var index = wishlist.indexOf(id);
      if (index === -1) {
        wishlist.push(id);
      } else {
        wishlist.splice(index, 1);
      }
      writeWishlist(wishlist);
      renderWishlistToggle(button);
      updateWishlistCount();
    });
  });

  // Keep the wishlist in sync across tabs/windows.
  window.addEventListener("storage", function (event) {
    if (event.key === WISHLIST_KEY) {
      wishlist = readWishlist();
      renderWishlist();
    }
  });

  renderWishlist();

  /* ---------- Newsletter ---------- */
  var newsletterForm = document.querySelector("[data-newsletter-form]");
  var emailInput = document.querySelector("[data-newsletter-email]");
  var messageEl = document.querySelector("[data-newsletter-message]");
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (newsletterForm && emailInput && messageEl) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = emailInput.value.trim();

      messageEl.classList.remove("is-success", "is-error");

      if (EMAIL_PATTERN.test(value)) {
        messageEl.textContent = "Thank you — you're on the list. Welcome to Luma.";
        messageEl.classList.add("is-success");
        emailInput.value = "";
      } else {
        messageEl.textContent = "Please enter a valid email address.";
        messageEl.classList.add("is-error");
      }
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      var target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
      // Keep the URL hash in sync without a jump
      if (history.replaceState) history.replaceState(null, "", hash);
    });
  });
})();