const tg = window.Telegram?.WebApp;

function syncTelegramTheme() {
  if (!tg) return;
  const params = tg.themeParams || {};
  const root = document.documentElement;
  const map = {
    "--tg-theme-bg-color": params.bg_color,
    "--tg-theme-secondary-bg-color": params.secondary_bg_color,
    "--tg-theme-text-color": params.text_color,
    "--tg-theme-hint-color": params.hint_color,
    "--tg-theme-button-color": params.button_color
  };
  for (const [name, value] of Object.entries(map)) {
    if (value) root.style.setProperty(name, value);
  }
}

if (tg) {
  tg.ready();
  tg.expand();
  syncTelegramTheme();
  tg.onEvent?.("themeChanged", syncTelegramTheme);
  tg.onEvent?.("viewportChanged", () => {
    document.documentElement.style.setProperty(
      "--viewport-height",
      `${tg.viewportHeight || window.innerHeight}px`
    );
  });
  try {
    tg.setHeaderColor?.("bg_color");
    tg.setBackgroundColor?.(tg.themeParams?.bg_color || "#09090b");
  } catch (_) {}
}

function goTo(id) {
  if (id === "top") {
    window.scrollTo({top: 0, behavior: "smooth"});
  } else {
    document.getElementById(id)?.scrollIntoView({behavior: "smooth", block: "start"});
  }
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === id);
  });
}

document.querySelectorAll("[data-page]").forEach(btn => {
  btn.addEventListener("click", () => goTo(btn.dataset.page));
});
document.querySelectorAll("[data-target]").forEach(btn => {
  btn.addEventListener("click", () => goTo(btn.dataset.target));
});
