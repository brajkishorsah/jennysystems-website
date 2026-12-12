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

  /* Mobile tab bar: bring the active tab into view */
  var tabs = document.getElementById("main-nav");
  var activeTab = tabs && tabs.querySelector("a.active");
  if (activeTab && tabs.scrollWidth > tabs.clientWidth) {
    tabs.scrollLeft = activeTab.offsetLeft - (tabs.clientWidth - activeTab.offsetWidth) / 2;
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
