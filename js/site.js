// Fills settings from config.js into any element that asks for them.
(function () {
  var c = window.RR || {};
  document.querySelectorAll("[data-rr]").forEach(function (el) {
    var v = c[el.getAttribute("data-rr")];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  document.querySelectorAll("[data-rr-email]").forEach(function (el) {
    if (c.email && c.email.indexOf("@") > 0) { el.textContent = c.email; el.setAttribute("href", "mailto:" + c.email); }
    else { el.textContent = c.email || ""; el.removeAttribute("href"); }
  });
  document.querySelectorAll("[data-rr-pay]").forEach(function (el) {
    var url = c[el.getAttribute("data-rr-pay")];
    if (url) { el.setAttribute("href", url); }
    else { el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); el.setAttribute("role", "link"); el.textContent = "Ordering opens soon"; }
  });
  var ready = c.traderName && c.traderName.charAt(0) !== "[" && c.traderAddress && c.traderAddress.charAt(0) !== "[" && c.email && c.email.indexOf("@") > 0;
  document.querySelectorAll("[data-rr-draft]").forEach(function (el) { el.hidden = !!ready; });
  var n = document.querySelectorAll("[data-rr-count]");
  if (n.length && window.RR_RULES) n.forEach(function (el) { el.textContent = window.RR_RULES.checks.length; });
})();
