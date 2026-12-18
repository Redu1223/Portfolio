/* Rediet Wale's portfolio: interactions.
   Bootstrap's JavaScript runs the navbar menu, the project panels, and the scrollspy.
   My code handles:
   1. Greeting by time of day     5. Copy phone number
   2. Dark/light theme            6. Contact form validation
   3. Project filter              7. Back-to-top button
   4. Closing the mobile menu */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Greeting by time of day */
  const hour = new Date().getHours();
  const part = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  document.getElementById("greeting").textContent = `Selam! ${part}, and welcome.`;
  document.getElementById("year").textContent = new Date().getFullYear();

  /* 2. Theme switch with Bootstrap's data-bs-theme, saved in localStorage */
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    const isLight = theme === "light";
    themeBtn.textContent = isLight ? "Dark mode" : "Light mode";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  let saved = null;
  try { saved = localStorage.getItem("rediet-theme"); } catch (e) { /* storage unavailable */ }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-bs-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("rediet-theme", next); } catch (e) { /* ignore */ }
  });

  /* 3. Project filter using Bootstrap pills; d-none hides a card */
  const pills = document.querySelectorAll("#projectFilters .nav-link");
  const projects = document.querySelectorAll(".project");

  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      const type = pill.dataset.filter;
      pills.forEach(p => {
        p.classList.toggle("active", p === pill);
        p.setAttribute("aria-pressed", String(p === pill));
      });
      projects.forEach(card => {
        card.classList.toggle("d-none", !(type === "all" || card.dataset.category === type));
      });
    });
  });

  /* 4. Close the mobile menu after choosing a link */
  const navMenu = document.getElementById("navMenu");
  navMenu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  /* 5. Copy the phone number to the clipboard */
  const copyBtn = document.getElementById("copyPhone");
  const copyStatus = document.getElementById("copyStatus");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("+251973690004");
      copyStatus.textContent = "Phone number copied.";
    } catch (e) {
      copyStatus.textContent = "Could not copy. Please select the number and copy it.";
    }
    setTimeout(() => { copyStatus.textContent = ""; }, 3000);
  });

  /* 6. Contact form validation: Bootstrap's is-invalid class shows each message */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const message = document.getElementById("message");
  const count = document.getElementById("count");

  const rules = {
    name:    { min: 2,  empty: "Enter your full name.", short: "Your name needs at least 2 characters." },
    email:   { empty: "Enter your email address." },
    subject: { min: 3,  empty: "Enter a subject.",      short: "The subject needs at least 3 characters." },
    message: { min: 10, empty: "Write a message.",      short: "The message needs at least 10 characters." }
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");
    const rule = rules[id];
    const value = input.value.trim();
    let text = "";

    if (!value) text = rule.empty;
    else if (rule.min && value.length < rule.min) text = rule.short;
    else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      text = "Enter a valid email address, for example name@example.com.";
    }

    error.textContent = text;
    input.classList.toggle("is-invalid", Boolean(text));
    input.classList.toggle("is-valid", !text);
    input.setAttribute("aria-invalid", String(Boolean(text)));
    return !text;
  }

  Object.keys(rules).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) validateField(id);
    });
  });

  message.addEventListener("input", () => { count.textContent = `${message.value.length}/500`; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    status.textContent = "";
    const results = Object.keys(rules).map(validateField);
    if (results.includes(false)) {
      form.querySelector(".is-invalid").focus();
      return;
    }
    // No server is connected, so nothing is sent.
    status.textContent = "Thank you. Your message passed validation (demo form, nothing was sent).";
    form.reset();
    form.querySelectorAll(".is-valid").forEach(el => el.classList.remove("is-valid"));
    count.textContent = "0/500";
  });

  /* 7. Back-to-top button appears after scrolling down */
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 500; });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
