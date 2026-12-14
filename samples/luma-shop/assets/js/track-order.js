/**
 * Luma Home — track-order.js
 * Track Your Order page: verify an order by number + email and render a
 * four-step delivery timeline. Progressive enhancement only — no backend,
 * no network requests, no persistence.
 */
(function () {
  "use strict";

  /* ---------- Fixed sample dataset (single source of demo orders) -------- */
  var SAMPLE_ORDERS = Object.freeze([
    Object.freeze({
      orderNumber: "LH-482913",
      email: "elena.m@example.com",
      customerName: "Elena M.",
      status: "Delivered",
      items: Object.freeze([
        Object.freeze({ name: "Aria Linen Sofa", quantity: 1 })
      ]),
      orderTotal: 1890,
      orderedOn: "2026-11-20",
      estimatedDelivery: "2026-11-27",
      stepDates: Object.freeze({
        Ordered: "2026-11-20",
        Processing: "2026-11-21",
        Shipped: "2026-11-24",
        Delivered: "2026-11-27"
      })
    }),
    Object.freeze({
      orderNumber: "LH-517240",
      email: "marcus.t@example.com",
      customerName: "Marcus T.",
      status: "Shipped",
      items: Object.freeze([
        Object.freeze({ name: "Terra Stoneware Dinner Set", quantity: 1 }),
        Object.freeze({ name: "Woven Jute Rug", quantity: 1 })
      ]),
      orderTotal: 465,
      orderedOn: "2026-12-06",
      estimatedDelivery: "2026-12-14",
      stepDates: Object.freeze({
        Ordered: "2026-12-06",
        Processing: "2026-12-07",
        Shipped: "2026-12-08"
      })
    }),
    Object.freeze({
      orderNumber: "LH-603418",
      email: "priya.r@example.com",
      customerName: "Priya R.",
      status: "Processing",
      items: Object.freeze([
        Object.freeze({ name: "Cloud Nine Duvet Set", quantity: 1 }),
        Object.freeze({ name: "Halcyon Table Lamp", quantity: 1 })
      ]),
      orderTotal: 405,
      orderedOn: "2026-12-08",
      estimatedDelivery: "2026-12-18",
      stepDates: Object.freeze({
        Ordered: "2026-12-08",
        Processing: "2026-12-08"
      })
    })
  ]);

  /* ---------- Fixed message catalog (exact user-facing strings) ---------- */
  var MESSAGES = Object.freeze({
    orderRequired: "Please enter your order number.",
    emailRequired: "Please enter the email address you used for the order.",
    orderFormat: "Please enter your order number as LH- followed by 6 digits (for example, LH-482913).",
    emailFormat: "Please enter a valid email address.",
    notFound: "We couldn't find that order."
  });

  var STATE_LABELS = Object.freeze({
    completed: "Completed",
    inProgress: "In progress",
    delivered: "Delivered",
    upcoming: "Upcoming"
  });

  /* ---------- Fixed lifecycle stages & formats --------------------------- */
  var STEP_NAMES = ["Ordered", "Processing", "Shipped", "Delivered"];
  var STATE = { complete: "complete", current: "current", upcoming: "upcoming" };
  var ORDER_PATTERN = /^LH-\d{6}$/i;
  // Mirrors the newsletter rule in main.js (EMAIL_PATTERN); re-declared here so
  // homepage code stays untouched.
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Pure helpers ----------------------------------------------- */
  function asString(value) {
    return value === null || value === undefined ? "" : String(value);
  }

  function normalizeOrderNumber(raw) {
    return asString(raw).trim().toUpperCase();
  }

  function normalizeEmail(raw) {
    return asString(raw).trim().toLowerCase();
  }

  function isWellFormedOrderNumber(raw) {
    return ORDER_PATTERN.test(asString(raw).trim());
  }

  function isPlausibleEmail(raw) {
    return EMAIL_PATTERN.test(asString(raw).trim());
  }

  function validateLookup(raw) {
    var orderValue = asString(raw && raw.orderNumber).trim();
    var emailValue = asString(raw && raw.email).trim();
    var outcome = { orderNumberError: "", emailError: "", wellFormed: false };

    if (!orderValue) outcome.orderNumberError = MESSAGES.orderRequired;
    if (!emailValue) outcome.emailError = MESSAGES.emailRequired;
    if (outcome.orderNumberError || outcome.emailError) return outcome;

    if (!isWellFormedOrderNumber(orderValue)) {
      outcome.orderNumberError = MESSAGES.orderFormat;
      return outcome;
    }
    if (!isPlausibleEmail(emailValue)) {
      outcome.emailError = MESSAGES.emailFormat;
      return outcome;
    }

    outcome.wellFormed = true;
    return outcome;
  }

  function findOrder(orderNumber, email) {
    var normOrder = normalizeOrderNumber(orderNumber);
    var normEmail = normalizeEmail(email);
    for (var i = 0; i < SAMPLE_ORDERS.length; i += 1) {
      var order = SAMPLE_ORDERS[i];
      if (
        normalizeOrderNumber(order.orderNumber) === normOrder &&
        normalizeEmail(order.email) === normEmail
      ) {
        return order;
      }
    }
    return null;
  }

  function deriveTimeline(status, stepDates) {
    var statusIndex = STEP_NAMES.indexOf(status);
    if (statusIndex < 0) statusIndex = 0;
    var dates = stepDates || {};

    return STEP_NAMES.map(function (name, index) {
      var state;
      if (index < statusIndex) state = STATE.complete;
      else if (index === statusIndex) state = STATE.current;
      else state = STATE.upcoming;

      var date = "";
      if (state === STATE.complete || state === STATE.current) {
        date = asString(dates[name]);
      }
      return { name: name, state: state, date: date };
    });
  }

  function stateLabel(step, status) {
    if (step.state === STATE.upcoming) return STATE_LABELS.upcoming;
    if (step.state === STATE.complete) return STATE_LABELS.completed;
    return status === "Delivered" ? STATE_LABELS.delivered : STATE_LABELS.inProgress;
  }

  function firstName(customerName) {
    var parts = asString(customerName).trim().split(/\s+/);
    return parts[0] || "";
  }

  function formatTotal(value) {
    var amount = Number(value);
    if (isNaN(amount)) amount = 0;
    return "$" + amount.toLocaleString("en-US");
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /* ---------- Controller ------------------------------------------------- */
  function initTrackOrder() {
    var form = document.querySelector("[data-track-form]");
    var orderInput = document.querySelector("[data-order-number]");
    var emailInput = document.querySelector("[data-email]");
    var orderError = document.querySelector("[data-error-order-number]");
    var emailError = document.querySelector("[data-error-email]");
    var result = document.querySelector("[data-track-result]");

    if (!form || !orderInput || !emailInput || !orderError || !emailError || !result) {
      return;
    }

    function clearFieldErrors() {
      orderError.textContent = "";
      emailError.textContent = "";
      orderInput.removeAttribute("aria-invalid");
      emailInput.removeAttribute("aria-invalid");
    }

    function clearResult() {
      clearFieldErrors();
      result.textContent = "";
    }

    function showFieldError(input, errorNode, message) {
      errorNode.textContent = message;
      input.setAttribute("aria-invalid", "true");
    }

    function renderTimeline(order) {
      var steps = deriveTimeline(order.status, order.stepDates);

      var outcome = el("div", "track-outcome");

      var head = el("div", "track-outcome-head");
      head.appendChild(el("p", "eyebrow", "Order status"));
      head.appendChild(
        el("h2", "track-outcome-title", "Hi " + firstName(order.customerName) + ", here is where your order stands.")
      );
      outcome.appendChild(head);

      var detail = el("div", "track-detail");

      var list = el("ol", "track-timeline");
      steps.forEach(function (step) {
        var item = el("li", "track-step is-" + step.state);
        item.appendChild(el("span", "track-step-marker", ""));

        var body = el("div", "track-step-body");
        body.appendChild(el("span", "track-step-name", step.name));
        body.appendChild(el("span", "track-step-state", stateLabel(step, order.status)));
        if (step.date) body.appendChild(el("span", "track-step-date", step.date));
        item.appendChild(body);

        list.appendChild(item);
      });
      detail.appendChild(list);

      var summary = el("aside", "track-summary");
      summary.appendChild(el("h3", "track-summary-name", firstName(order.customerName)));

      var items = el("ul", "track-summary-items");
      order.items.forEach(function (line) {
        items.appendChild(el("li", "track-summary-item", line.name + " \u00D7 " + line.quantity));
      });
      summary.appendChild(items);

      var total = el("p", "track-summary-total");
      total.appendChild(el("span", "track-summary-total-label", "Total"));
      total.appendChild(el("span", "track-summary-total-value", formatTotal(order.orderTotal)));
      summary.appendChild(total);

      detail.appendChild(summary);
      outcome.appendChild(detail);

      return outcome;
    }

    function renderNotFound() {
      var outcome = el("div", "track-outcome track-outcome--empty");
      outcome.appendChild(el("p", "track-notfound", MESSAGES.notFound));
      return outcome;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearResult();

      var rawOrder = orderInput.value;
      var rawEmail = emailInput.value;
      var validation = validateLookup({ orderNumber: rawOrder, email: rawEmail });

      if (validation.orderNumberError || validation.emailError) {
        if (validation.orderNumberError) showFieldError(orderInput, orderError, validation.orderNumberError);
        if (validation.emailError) showFieldError(emailInput, emailError, validation.emailError);
        if (validation.orderNumberError) orderInput.focus();
        else emailInput.focus();
        return;
      }

      var order = findOrder(rawOrder, rawEmail);

      if (order) result.appendChild(renderTimeline(order));
      else result.appendChild(renderNotFound());

      result.focus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTrackOrder);
  } else {
    initTrackOrder();
  }
})();