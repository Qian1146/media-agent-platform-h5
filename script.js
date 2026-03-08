const panels = Array.from(document.querySelectorAll(".panel"));
const dots = Array.from(document.querySelectorAll(".dot"));
const hudTitle = document.querySelector("#hud-title");
const hudCurrent = document.querySelector("#hud-current");
const revealItems = Array.from(document.querySelectorAll(".reveal"));

const setActivePanel = (panel) => {
  const index = Number(panel.dataset.index || 1);
  hudTitle.textContent = panel.dataset.title || "";
  hudCurrent.textContent = String(index).padStart(2, "0");

  dots.forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.target === panel.id);
  });
};

const panelObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible) {
      setActivePanel(visible.target);
    }
  },
  {
    threshold: [0.35, 0.55, 0.75],
  }
);

panels.forEach((panel) => panelObserver.observe(panel));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 6, 5) * 80}ms`;
  revealObserver.observe(item);
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const target = document.getElementById(dot.dataset.target);

    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

if (panels[0]) {
  setActivePanel(panels[0]);
}
