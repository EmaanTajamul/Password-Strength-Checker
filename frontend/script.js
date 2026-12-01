(() => {
  "use strict";

  const API_URL = "http://127.0.0.1:8000/predict";
  const TIMEOUT_MS = 10000;

  const form = document.getElementById("form");
  const input = document.getElementById("password");
  const toggle = document.getElementById("toggle");
  const submit = document.getElementById("submit");
  const btnText = document.getElementById("btn-text");
  const statusBox = document.getElementById("status");
  const result = document.getElementById("result");
  const badge = document.getElementById("badge");
  const headline = document.getElementById("headline");
  const advice = document.getElementById("advice");
  const bars = result.querySelectorAll(".meter span");

  // Keyed by the backend's `prediction` value (0, 1, 2).
  const LEVELS = {
    0: { label: "Weak", bars: 1,
         advice: "This password is easy to guess. Make it longer and mix in uppercase letters, numbers and symbols.",
         icon: '<path d="M12 8v5M12 16.5v.01"/><path d="M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>' },
    1: { label: "Medium", bars: 2,
         advice: "A reasonable start. Add more length or a few extra symbols to make it harder to crack.",
         icon: '<path d="M5 12h14"/>' },
    2: { label: "Strong", bars: 3,
         advice: "Nice work. This password has a good mix of length and character types.",
         icon: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' }
  };

  toggle.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.querySelector(".eye").hidden = show;
    toggle.querySelector(".eye-off").hidden = !show;
    input.focus();
  });

  input.addEventListener("input", () => {
    input.classList.remove("invalid");
    hideStatus();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = input.value;

    if (!password) {
      input.classList.add("invalid");
      showStatus("Enter a password to check.");
      result.hidden = true;
      input.focus();
      return;
    }

    setLoading(true);
    hideStatus();
    result.hidden = true;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        signal: controller.signal,
        cache: "no-store",
        credentials: "omit"
      });

      let data = null;
      try { data = await response.json(); } catch (_) { /* non-JSON body */ }

      if (!response.ok) {
        throw new Error(`The server returned an error (HTTP ${response.status}).`);
      }
      // The backend replies 200 with {"error": "..."} for empty passwords.
      if (data && data.error) {
        throw new Error(data.error);
      }
      if (!data || !(Number(data.prediction) in LEVELS)) {
        throw new Error("The server sent a response this page doesn't understand.");
      }

      renderResult(Number(data.prediction));
    } catch (err) {
      if (err.name === "AbortError") {
        showStatus("The request timed out. Check that the API is running and try again.");
      } else if (err instanceof TypeError) {
        showStatus("Can't reach the API at 127.0.0.1:8000. Start the server, and make sure CORS allows this page's origin.");
      } else {
        showStatus(err.message);
      }
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  });

  function renderResult(level) {
    const info = LEVELS[level];
    result.dataset.level = String(level);
    headline.textContent = info.label;
    advice.textContent = info.advice;
    badge.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${info.icon}</svg>`;
    bars.forEach((bar, i) => bar.classList.toggle("on", i < info.bars));
    result.hidden = false;
  }

  function setLoading(isLoading) {
    submit.disabled = isLoading;
    submit.classList.toggle("loading", isLoading);
    btnText.textContent = isLoading ? "Checking…" : "Check password";
  }

  function showStatus(message) {
    statusBox.textContent = message;
    statusBox.hidden = false;
  }

  function hideStatus() {
    statusBox.hidden = true;
    statusBox.textContent = "";
  }
})();
