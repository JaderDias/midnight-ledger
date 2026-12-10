(() => {
  const key = "midnight-ledger-theme";
  const root = document.documentElement;
  let mode = "dark";
  try { if (localStorage.getItem(key) === "light") mode = "light"; } catch {}
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme() {
    root.dataset.theme = mode;
    themeColor.setAttribute("content", mode === "light" ? "#f8f1e7" : "#110e12");
  }

  applyTheme();
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    const updateButton = () => button.setAttribute("aria-pressed", String(mode === "light"));
    updateButton();
    button.addEventListener("click", () => {
      mode = mode === "light" ? "dark" : "light";
      applyTheme();
      updateButton();
      try { localStorage.setItem(key, mode); } catch {}
    });
  });
})();
