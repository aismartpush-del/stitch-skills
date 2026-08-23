(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var mobileNav = document.querySelector(".mobile-nav");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("form[data-contact-email]").forEach(function (leadForm) {
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();

      function fieldValue(fieldName) {
        var field = leadForm.querySelector('[name="' + fieldName + '"]');
        return field ? field.value.trim() : "";
      }

      var name = fieldValue("name");
      var phone = fieldValue("phone");
      var business = fieldValue("business");
      var reason = fieldValue("reason");

      var subject = "פנייה חדשה מהאתר" + (name ? " - " + name : "");
      var lines = [];
      if (name) lines.push("שם מלא: " + name);
      if (phone) lines.push("טלפון: " + phone);
      if (business) lines.push("שם העסק: " + business);
      if (reason) lines.push("סיבת הפנייה: " + reason);

      var mailto =
        "mailto:" + leadForm.dataset.contactEmail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = mailto;
    });
  });

  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
})();
