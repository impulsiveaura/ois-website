// Orbital Industrial Systems — site scripts
(function () {
  "use strict";

  // Mobile nav
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", header.classList.contains("open"));
    });
    header.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { header.classList.remove("open"); });
    });
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // Animated resilience gauge (count up), if present
  var gauge = document.getElementById("gaugeNum");
  var arc = document.getElementById("gaugeArc");
  if (gauge) {
    var target = parseInt(gauge.getAttribute("data-target") || "87", 10);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce) {
      gauge.textContent = target;
      if (arc) setArc(target);
    } else {
      var start = null, dur = 1400;
      function step(t) {
        if (!start) start = t;
        var p = Math.min(1, (t - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.round(eased * target);
        gauge.textContent = val;
        if (arc) setArc(val);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }
  function setArc(v) {
    // circumference for r=52 ≈ 326.7; show v/100 of it
    var C = 326.7;
    arc.style.strokeDasharray = C;
    arc.style.strokeDashoffset = C * (1 - v / 100);
  }

  // Contact form (static — no backend). Shows a confirmation and offers mailto.
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("formMsg");
      if (msg) msg.style.display = "block";
      var name = encodeURIComponent((form.name && form.name.value) || "");
      var body = encodeURIComponent((form.message && form.message.value) || "");
      // Optional mailto fallback so the message isn't lost until a backend is connected
      var link = document.getElementById("mailtoFallback");
      if (link) link.href = "mailto:sharafsrahman@orbsys.co.uk?subject=Website enquiry from " + name + "&body=" + body;
      form.reset();
    });
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
