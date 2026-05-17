// =============================================
//   Events Guide - Main JavaScript
// =============================================

// ===== Shared Helpers =====

/** Return image URL or fallback placeholder */
function imgSrc(img) {
  if (!img) return "https://picsum.photos/800/450?random=99";
  return img.indexOf("http") === 0 ? img : img;
}

/** Return Bootstrap badge class for a category */
function catClass(cat) {
  var map = {
    culture: "bg-warning",
    sports: "bg-success",
    music: "bg-danger",
    family: "bg-info",
  };
  return map[cat] || "bg-secondary";
}

/** Format ISO date string to DD/MM/YYYY */
function formatDate(dateStr) {
  var d = new Date(dateStr + "T00:00:00");
  var day = String(d.getDate()).padStart(2, "0");
  var mon = String(d.getMonth() + 1).padStart(2, "0");
  return day + "/" + mon + "/" + d.getFullYear();
}

/** Truncate a string to a given length */
function truncate(str, len) {
  if (!str) return "";
  return str.length > len ? str.substring(0, len) + "..." : str;
}

// ===== Event Data =====
var allEvents = [];

/** Fetch events from JSON file and merge with localStorage demo events */
function loadEvents(callback) {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "./assets/data/events.json", true);
  xhr.onload = function () {
    if (xhr.status === 200) {
      allEvents = JSON.parse(xhr.responseText);
    }
    var demo = JSON.parse(localStorage.getItem("demoEvents") || "[]");
    allEvents = allEvents.concat(demo);
    if (callback) callback();
  };
  xhr.onerror = function () {
    var demo = JSON.parse(localStorage.getItem("demoEvents") || "[]");
    allEvents = demo;
    if (callback) callback();
  };
  xhr.send();
}

/** Find an event by its ID */
function getEventById(id) {
  for (var i = 0; i < allEvents.length; i++) {
    if (allEvents[i].id === id) return allEvents[i];
  }
  return null;
}

// ===== Render Event Card =====

/** Build an event card HTML string from an event object */
function renderEventCard(ev) {
  return (
    '<div class="col-lg-4 col-md-6 event-item animate-in"' +
    ' data-category="' +
    (ev.category || "") +
    '"' +
    ' data-date="' +
    (ev.event_date || "") +
    '"' +
    ' data-title="' +
    (ev.title || "").toLowerCase() +
    '">' +
    '<div class="event-card card h-100">' +
    '<img src="' +
    imgSrc(ev.image) +
    '" class="card-img-top" alt="' +
    (ev.title || "") +
    '">' +
    '<div class="card-body d-flex flex-column">' +
    '<span class="badge ' +
    catClass(ev.category) +
    ' mb-2 align-self-start">' +
    (ev.category || "") +
    "</span>" +
    '<h5 class="card-title">' +
    (ev.title || "") +
    "</h5>" +
    '<p class="event-meta"><i class="fas fa-calendar-alt"></i> ' +
    formatDate(ev.event_date) +
    "</p>" +
    '<p class="event-meta"><i class="fas fa-map-marker-alt"></i> ' +
    (ev.location || "") +
    "</p>" +
    '<p class="card-text flex-grow-1">' +
    truncate(ev.description || "", 100) +
    "</p>" +
    '<a href="./event.html?id=' +
    ev.id +
    '" class="btn-details mt-auto">' +
    '<span>Details</span><i class="fas fa-arrow-right"></i></a>' +
    "</div></div></div>"
  );
}

// ===== Navigation Active State =====

/** Highlight the current page in the navigation bar */
function setActiveNav() {
  var page = window.location.pathname.split("/").pop() || "index.html";
  var key = page.replace(".html", "");
  var links = document.querySelectorAll("[data-nav]");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("data-nav") === key) {
      links[i].classList.add("active");
    }
  }
}

// ===== Navbar Scroll Effect =====

/** Add shrink class to navbar on scroll */
function handleNavbarScroll() {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  if (window.scrollY > 60) {
    nav.classList.add("navbar-shrink");
  } else {
    nav.classList.remove("navbar-shrink");
  }
}

// ===== Scroll Up/Down Button =====

/** Toggle button icon and visibility based on scroll position */
function updateScrollBtn() {
  var btn = document.getElementById("scrollBtn");
  if (!btn) return;
  var scrollY = window.scrollY || window.pageYOffset;
  var docHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.offsetHeight,
    document.body.clientHeight,
    document.documentElement.clientHeight,
  );
  var windowHeight = window.innerHeight;
  var isAtBottom = scrollY + windowHeight >= docHeight - 10;

  if (scrollY > 200) {
    btn.classList.add("visible");
  } else {
    btn.classList.remove("visible");
  }

  if (scrollY < 100) {
    btn.innerHTML = '<i class="fas fa-chevron-down"></i>';
    btn.title = "Scroll to Bottom";
  } else if (isAtBottom) {
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    btn.title = "Scroll to Top";
  } else {
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    btn.title = "Scroll to Top";
  }
}

/** Scroll to top or bottom when button is clicked */
function scrollBtnClick() {
  var btn = document.getElementById("scrollBtn");
  if (!btn) return;
  var scrollY = window.scrollY || window.pageYOffset;
  if (scrollY < 100) {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

window.addEventListener("scroll", updateScrollBtn);
window.addEventListener("resize", updateScrollBtn);

// ===== Dark Mode =====

/** Toggle dark mode on/off and persist preference */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  var isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark ? "true" : "false");

  var btn = document.getElementById("darkModeBtn");
  if (btn) {
    btn.title = isDark ? "Light Mode" : "Dark Mode";
  }
}

/** Restore dark mode preference on page load */
document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    var btn = document.getElementById("darkModeBtn");
    if (btn) {
      btn.title = "Light Mode";
    }
  }
});

// ===== Filter Events (events.html) =====

/** Filter events by search term, category, and date */
function filterEvents() {
  var category = document.getElementById("categoryFilter")
    ? document.getElementById("categoryFilter").value
    : "";
  var dateVal = document.getElementById("dateFilter")
    ? document.getElementById("dateFilter").value
    : "";
  var search = document.getElementById("searchInput")
    ? document.getElementById("searchInput").value.toLowerCase().trim()
    : "";

  var items = document.querySelectorAll(".event-item");
  var count = 0;

  items.forEach(function (item) {
    var itemCat = item.getAttribute("data-category") || "";
    var itemDate = item.getAttribute("data-date") || "";
    var itemTitle = (item.getAttribute("data-title") || "").toLowerCase();

    var okCat = !category || itemCat === category;
    var okDate = !dateVal || itemDate === dateVal;
    var okSearch = !search || itemTitle.indexOf(search) !== -1;

    if (okCat && okDate && okSearch) {
      item.style.display = "block";
      count++;
    } else {
      item.style.display = "none";
    }
  });

  var noResult = document.getElementById("noResults");
  if (noResult) {
    noResult.style.display = count === 0 ? "block" : "none";
  }
}

/** Clear all filters and show all events */
function resetFilters() {
  var si = document.getElementById("searchInput");
  var cf = document.getElementById("categoryFilter");
  var df = document.getElementById("dateFilter");
  if (si) si.value = "";
  if (cf) cf.value = "";
  if (df) df.value = "";
  filterEvents();
}

// ===== Contact Form Validation =====

/** Validate contact form fields and show success/error messages */
function validateContactForm(e) {
  e.preventDefault();

  var name = document.getElementById("contactName").value.trim();
  var email = document.getElementById("contactEmail").value.trim();
  var message = document.getElementById("contactMessage").value.trim();
  var alertEl = document.getElementById("formAlert");

  function showAlert(type, text) {
    alertEl.className = "alert alert-" + type + " mt-3";
    alertEl.textContent = text;
    alertEl.style.display = "block";
    alertEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  alertEl.style.display = "none";

  if (!name) {
    showAlert("danger", "Please enter your full name.");
    document.getElementById("contactName").focus();
    return false;
  }

  if (!email) {
    showAlert("danger", "Please enter your email address.");
    document.getElementById("contactEmail").focus();
    return false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showAlert("danger", "Email format is invalid. Example: name@example.com");
    document.getElementById("contactEmail").focus();
    return false;
  }

  if (!message) {
    showAlert("danger", "Please write your message.");
    document.getElementById("contactMessage").focus();
    return false;
  }

  if (message.length < 10) {
    showAlert("danger", "Message is too short, please write more clearly.");
    document.getElementById("contactMessage").focus();
    return false;
  }

  showAlert(
    "success",
    "Your message has been sent successfully! We will contact you as soon as possible.",
  );
  document.getElementById("contactForm").reset();
  return true;
}

// ===== Share Event =====

/** Share event via native share API or fallback to clipboard copy */
function shareEvent(title) {
  if (navigator.share) {
    navigator
      .share({
        title: title,
        text: "Check out this event: " + title,
        url: window.location.href,
      })
      .catch(function () {});
  } else {
    copyToClipboard(window.location.href);
    alert("Event link copied to clipboard!");
  }
}

/** Copy text to clipboard using a temporary textarea */
function copyToClipboard(text) {
  var el = document.createElement("textarea");
  el.value = text;
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
}

// ===== Add to Google Calendar =====

/** Open Google Calendar with event details pre-filled */
function addToCalendar(title, date, location) {
  var d = date.replace(/-/g, "");
  var url =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent(title) +
    "&dates=" +
    d +
    "/" +
    d +
    "&location=" +
    encodeURIComponent(location || "") +
    "&details=" +
    encodeURIComponent("Event from Events Guide");
  window.open(url, "_blank");
}

// ===== Booking Confirmation =====

/** Show a success toast and close the booking modal */
function confirmBooking() {
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("bookingModal"),
  );
  if (modal) modal.hide();
  var alertDiv = document.createElement("div");
  alertDiv.className =
    "alert alert-success alert-dismissible fade show position-fixed";
  alertDiv.style.cssText = "top:80px; left:20px; right:20px; z-index:9999; max-width:500px; margin:0 auto;";
  alertDiv.innerHTML =
    '<i class="fas fa-check-circle me-2"></i><strong>Your booking has been confirmed!</strong> A confirmation email will be sent to you.' +
    '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>';
  document.body.appendChild(alertDiv);
  setTimeout(function () {
    alertDiv.remove();
  }, 5000);
}

// ===== Scroll Animations =====

var scrollObserver = null;

/** Observe elements and fade them in when they enter the viewport */
function initScrollAnimations() {
  scrollObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
  );

  observeAnimatableElements();
}

/** Observe all current and new animatable elements */
function observeAnimatableElements() {
  if (!scrollObserver) return;
  document
    .querySelectorAll(
      ".animate-in, .animate-in-left, .animate-in-right, .animate-in-scale, " +
      ".event-card, .category-box, .team-card, .about-feature-card, " +
      ".stat-item, .policy-card, .info-card, .contact-form-card, .contact-info-card"
    )
    .forEach(function (el) {
      if (!el.classList.contains("animate-in") &&
          !el.classList.contains("animate-in-left") &&
          !el.classList.contains("animate-in-right") &&
          !el.classList.contains("animate-in-scale")) {
        el.classList.add("animate-in");
      }
      if (!el.classList.contains("visible")) {
        scrollObserver.observe(el);
      }
    });
}

// ===== Animated Counters =====

/** Animate numeric counters when they enter the viewport */
function initCounters() {
  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute("data-target"), 10);
          if (isNaN(target)) return;
          var current = 0;
          var step = Math.max(1, Math.floor(target / 40));
          var interval = setInterval(function () {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            el.textContent = current + "+";
          }, 30);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );

  document.querySelectorAll("[data-target]").forEach(function (el) {
    counterObserver.observe(el);
  });
}

// ===== Init on Load =====
document.addEventListener("DOMContentLoaded", function () {
  // Set footer year
  var yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Set active nav
  setActiveNav();

  // Init scroll animations
  initScrollAnimations();

  // Navbar scroll effect
  window.addEventListener("scroll", handleNavbarScroll);
  handleNavbarScroll();
});
