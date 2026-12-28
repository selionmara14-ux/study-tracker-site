(function () {
  "use strict";

  var root = document.documentElement;
  var themeKey = "study-tracker-theme";
  var toggle = document.getElementById("theme-toggle");
  var navToggle = document.getElementById("nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var header = document.getElementById("site-header");

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function syncToggle() {
    if (!toggle) {
      return;
    }
    toggle.setAttribute("aria-pressed", isDark() ? "true" : "false");
    toggle.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode");
  }

  function setTheme(theme, remember) {
    root.setAttribute("data-theme", theme);
    if (remember) {
      try {
        window.localStorage.setItem(themeKey, theme);
      } catch (error) {
        return;
      }
    }
    syncToggle();
  }

  syncToggle();

  if (toggle) {
    toggle.addEventListener("click", function () {
      setTheme(isDark() ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    var scheme = window.matchMedia("(prefers-color-scheme: dark)");
    var followSystem = function (event) {
      var stored = null;
      try {
        stored = window.localStorage.getItem(themeKey);
      } catch (error) {
        stored = null;
      }
      if (!stored) {
        root.setAttribute("data-theme", event.matches ? "dark" : "light");
        syncToggle();
      }
    };
    if (scheme.addEventListener) {
      scheme.addEventListener("change", followSystem);
    }
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", open ? "false" : "true");
      navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      mobileNav.classList.toggle("is-open", !open);
    });

    Array.prototype.forEach.call(mobileNav.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        mobileNav.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        mobileNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  function onScroll() {
    if (!header) {
      return;
    }
    header.classList.toggle("is-stuck", window.scrollY > 6);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(items, function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });

    Array.prototype.forEach.call(items, function (item) {
      observer.observe(item);
    });
  }

  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (node) {
    node.textContent = year;
  });
})();
