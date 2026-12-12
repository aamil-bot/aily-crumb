// DAILY CRUMB — small interactions shared by the website.
// This file uses plain JavaScript (vanilla JavaScript); no extra library is required.

// 1) MOBILE NAVIGATION
// Find the hamburger button and the navigation element in the current page.
const toggle = document.querySelector(".nav-toggle"),
  nav = document.getElementById("site-nav");

// Some pages may not contain these elements, so check before adding listeners.
if (toggle && nav) {
  // Clicking the button adds/removes "open". CSS uses this class to show the menu.
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    // Keep accessibility attributes in sync with the menu's visible state.
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
}

// Pressing Escape closes an open mobile menu and returns focus to its button.
document.addEventListener("keydown", (e) => {
  if (toggle && nav && e.key === "Escape" && nav.classList.contains("open")) {
    toggle.click();
    toggle.focus();
  }
});

// 2) IMAGE FALLBACK
// If a remote photo cannot load, use the local file named in data-fallback.
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener(
    "error",
    () => {
      // Avoid trying to load the same fallback repeatedly.
      if (img.src !== new URL(img.dataset.fallback, document.baseURI).href) {
        img.src = img.dataset.fallback;
      }
    },
    { once: true },
  );
});

// 3) MENU CATEGORY FILTER (menu.html)
// Each button's data-filter value is compared with each section's data-group value.
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;

    // Highlight the selected button and update its screen-reader state.
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });

    // Hide categories that do not match the selected filter.
    document
      .querySelectorAll(".menu-cat")
      .forEach((section) =>
        section.classList.toggle(
          "hidden",
          f !== "all" && section.dataset.group !== f,
        ),
      );
  }),
);

// 4) CONTACT FORM DEMO (contact.html)
// preventDefault stops the browser's normal form submission/reload.
// This form only displays a demo message; it does not send or store anything.
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("form-status").textContent =
      "Thank you, " +
      form.name.value.trim() +
      ". This is a demo form, so your message was not sent.";
    form.reset();
  });
}
