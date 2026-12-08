const menuButton = document.querySelector(".menu-toggle");
const navigationPanel = document.querySelector(".navigation__panel");
const navigationLinks = document.querySelectorAll(".navigation__link");
const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-toggle__label");
const themeIcon = document.querySelector(".theme-toggle__icon");
const yearElement = document.querySelector("#current-year");
const skillCards = document.querySelectorAll(".skill-card");
const typedName = document.querySelector("#typed-name");
const sections = document.querySelectorAll("main section[id], #contact");
const portraitFrame = document.querySelector(".portrait-frame");
const portraitVideo = document.querySelector(".portrait-frame__video");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  navigationPanel.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigationPanel.classList.toggle("is-open", !isExpanded);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});

themeButton.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  const switchTheme = () => {
    document.documentElement.dataset.theme = nextTheme;
    themeButton.setAttribute("aria-pressed", String(nextTheme === "dark"));
    themeLabel.textContent = nextTheme === "dark" ? "Light mode" : "Dark mode";
    themeIcon.textContent = nextTheme === "dark" ? "☼" : "◐";
    document.querySelector('meta[name="theme-color"]').setAttribute(
      "content",
      nextTheme === "dark" ? "#100d14" : "#fffafd",
    );
  };

  switchTheme();
});

skillCards.forEach((card) => {
  card.addEventListener("click", () => {
    const isExpanded = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!isExpanded));
    card.querySelector(".skill-card__detail").hidden = isExpanded;
  });
});

if (portraitFrame && portraitVideo && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const syncPortraitPlayback = () => {
    const shouldPlay = portraitFrame.matches(":hover") || portraitFrame.contains(document.activeElement);
    portraitFrame.classList.toggle("is-playing", shouldPlay);

    if (shouldPlay) {
      portraitVideo.play().catch((error) => {
        if (error.name !== "AbortError") {
          portraitFrame.classList.remove("is-playing");
          console.error("Could not play the portrait hover video.", error);
        }
      });
      return;
    }

    portraitVideo.pause();
    portraitVideo.currentTime = 0;
  };

  portraitFrame.addEventListener("pointerenter", syncPortraitPlayback);
  portraitFrame.addEventListener("pointerleave", syncPortraitPlayback);
  portraitFrame.addEventListener("focusin", syncPortraitPlayback);
  portraitFrame.addEventListener("focusout", syncPortraitPlayback);
}

yearElement.textContent = String(new Date().getFullYear());

if (typedName && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const characters = Array.from("Luis Alfonso A. Gonzalez");
  let position = 0;
  typedName.textContent = "";

  const typeNextCharacter = () => {
    if (position === characters.length) {
      return;
    }

    typedName.textContent += characters[position];
    position += 1;
    window.setTimeout(typeNextCharacter, 55);
  };

  window.setTimeout(typeNextCharacter, 180);
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navigationLinks.forEach((link) => {
        const isCurrentSection = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrentSection);
        if (isCurrentSection) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));
