// Daily Crumb - minimal vanilla JavaScript
// 1. Mobile menu
const toggle = document.querySelector(".nav-toggle"),
  nav = document.getElementById("site-nav");
if (toggle && nav)
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
document.addEventListener("keydown", (e) => {
  if (toggle && nav && e.key === "Escape" && nav.classList.contains("open")) {
    toggle.click();
    toggle.focus();
  }
});
// 0. Remote image fallback: use the bundled placeholder if an online photo cannot load.
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener(
    "error",
    () => {
      if (img.src !== new URL(img.dataset.fallback, document.baseURI).href) {
        img.src = img.dataset.fallback;
      }
    },
    { once: true },
  );
});
// 2. Menu category filter (menu.html only)
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    document
      .querySelectorAll(".menu-cat")
      .forEach((s) =>
        s.classList.toggle("hidden", f !== "all" && s.dataset.group !== f),
      );
  }),
);
// 3. Contact form demo (contact.html only)
const form = document.getElementById("contact-form");
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("form-status").textContent =
      "Thank you, " +
      form.name.value.trim() +
      ". This is a demo form, so your message was not sent.";
    form.reset();
  });
