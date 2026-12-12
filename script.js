document.addEventListener("DOMContentLoaded", function () {
  /* Highlight the current page in the main navigation using clean URLs */
  var currentPath = window.location.pathname.replace(/[\\/]+/g, "/");
  if (currentPath.length > 1 && currentPath.endsWith("/")) {
    currentPath = currentPath.slice(0, -1);
  }

  document.querySelectorAll("#main-nav a").forEach(function (link) {
    var linkPath;
    try {
      linkPath = new URL(link.getAttribute("href"), window.location.origin).pathname;
    } catch (error) {
      return;
    }

    if (linkPath.length > 1 && linkPath.endsWith("/")) {
      linkPath = linkPath.slice(0, -1);
    }

    if (linkPath === currentPath) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  /* Footer copyright year */
  document.querySelectorAll(".current-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Mobile menu: hamburger opens a dropdown card */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    function setMenu(open) {
      nav.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      setMenu(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 800) setMenu(false);
    });
  }

  /* Top bar: slides away while scrolling down the page, returns on the way back up */
  var bar = document.querySelector("header");
  if (bar) {
    var lastY = window.pageYOffset;
    var ticking = false;
    function updateBar() {
      var y = Math.max(window.pageYOffset, 0);
      var delta = y - lastY;
      var menuOpen = nav && nav.classList.contains("open");
      if (y <= 10 || delta < -6 || menuOpen) {
        bar.classList.remove("header-hidden");
      } else if (delta > 6 && y > bar.offsetHeight) {
        bar.classList.add("header-hidden");
      }
      if (Math.abs(delta) > 6 || y <= 10) lastY = y;
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateBar); }
    }, { passive: true });
    bar.addEventListener("focusin", function () { bar.classList.remove("header-hidden"); });
  }

  /* Contact form: opens the visitor's email app with the message filled in,
     so no enquiry is lost while no form backend is connected. */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (form.elements["website"] && form.elements["website"].value) return; /* honeypot */

      var f = form.elements;
      var body =
        "Name: " + f["name"].value + "\n" +
        "Email: " + f["email"].value + "\n" +
        "Phone: " + (f["phone"].value || "-") + "\n" +
        "Enquiry type: " + f["subject"].value + "\n\n" +
        f["message"].value;

      var status = document.getElementById("formMessage");
      status.textContent =
        "Opening your email app. If nothing opens, please write to contact@jennysystems.com.";

      window.location.href =
        "mailto:contact@jennysystems.com" +
        "?subject=" + encodeURIComponent(f["subject"].value + " - Website Enquiry") +
        "&body=" + encodeURIComponent(body);
    });
  }
});
