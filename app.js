let selectedTheme = "hacker";
let isMuted = false;

const startClickAudio = new Audio("assets/sound/mixkit-sci-fi-click-900.wav");
const toggleClickAudio = new Audio("assets/sound/mixkit-on-or-off-light-switch-tap-2585.wav");
const uiClickAudio = new Audio("assets/sound/mixkit-select-click-1109.wav");
const tabSlideAudio = new Audio("assets/sound/mixkit-paper-slide-1530.wav");

const playClick = (audio) => {
  if (!audio) {
    return;
  }
  audio.currentTime = 0;
  audio.play().catch(() => {});
};

const setTheme = (theme) => {
  document.body.setAttribute("data-theme", theme);
  selectedTheme = theme;
};
const loadIncludes = async () => {
  const targets = document.querySelectorAll("[data-include]");
  const tasks = Array.from(targets).map(async (target) => {
    const path = target.getAttribute("data-include");
    if (!path) {
      return;
    }

    const response = await fetch(path);
    if (!response.ok) {
      return;
    }

    const html = await response.text();
    target.innerHTML = html;
  });

  await Promise.all(tasks);
};

const initUI = () => {
  const themeCards = document.querySelectorAll(".theme-card");
  const startButton = document.getElementById("start-btn");
  const startScreen = document.getElementById("start-screen");
  const site = document.getElementById("site");
  const folderTabs = document.querySelectorAll(".folder-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const themeSelect = document.getElementById("theme-select");
  const muteToggle = document.getElementById("mute-toggle");
  const muteIcon = document.getElementById("mute-icon");
  const backButton = document.getElementById("back-btn");

  if (themeSelect) {
    themeSelect.value = selectedTheme;
    themeSelect.addEventListener("change", (event) => {
      playClick(uiClickAudio);
      setTheme(event.target.value);
    });
  }

  themeCards.forEach((card) => {
    card.classList.toggle("is-active", card.dataset.theme === selectedTheme);
    card.addEventListener("click", () => setTheme(card.dataset.theme));
  });

  if (startButton) {
    startButton.addEventListener("click", () => {
      playClick(startClickAudio);
      document.body.classList.add("in-site");
      startScreen.classList.add("hidden");
      site.classList.remove("hidden");
      if (backButton) {
        backButton.classList.remove("hidden");
      }
      site.style.animation = "rise 0.8s ease";

      if (window.startAudio && !isMuted) {
        window.startAudio.play().catch(() => {});
      }
    });
  }

  if (backButton) {
    backButton.addEventListener("click", () => {
      playClick(uiClickAudio);
      document.body.classList.remove("in-site");
      site.classList.add("hidden");
      startScreen.classList.remove("hidden");
      backButton.classList.add("hidden");
    });
  }

  if (muteToggle) {
    muteToggle.addEventListener("click", () => {
      playClick(toggleClickAudio);
      isMuted = !isMuted;
      muteToggle.setAttribute("aria-pressed", String(isMuted));
      muteToggle.setAttribute("aria-label", isMuted ? "Unmute audio" : "Mute audio");

      if (muteIcon) {
        muteIcon.src = isMuted
          ? "assets/off-removebg-preview (1).png"
          : "assets/ON-removebg-preview.png";
        muteIcon.alt = isMuted ? "Audio off" : "Audio on";
      }

      if (window.startAudio) {
        window.startAudio.muted = isMuted;
        if (isMuted) {
          window.startAudio.pause();
        }
      }
    });
  }

  folderTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      playClick(tabSlideAudio);
      const targetId = tab.dataset.tab;

      folderTabs.forEach((item) => item.classList.remove("is-active"));
      tabPanels.forEach((panel) => panel.classList.remove("is-active"));

      tab.classList.add("is-active");
      const activePanel = document.getElementById(targetId);
      if (activePanel) {
        activePanel.classList.add("is-active");
      }
    });
  });
};

document.addEventListener("DOMContentLoaded", async () => {
  await loadIncludes();
  initUI();
  setTheme(selectedTheme);
});
