/* Mobile navigation controller for the compact menu. */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".top-nav");
  const toggle = document.querySelector(".mobile-nav-toggle");
  const links = document.querySelector(".nav-links");
  const toggleLabel = toggle?.querySelector("span");

  if (!nav || !toggle || !links) return;

  // Keep navigation focused while the site is between elections.
  links.replaceChildren();
  const addNavigationLink = (href, label) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (window.location.pathname.endsWith(`/${href}`)) link.setAttribute("aria-current", "page");
    links.appendChild(link);
  };

  addNavigationLink("index.html", "Home");
  addNavigationLink("national-averages.html", "Generic Ballot");
  addNavigationLink("archive.html", "2026 Archive");
  addNavigationLink("methodology.html", "About the Project");

  const page = window.location.pathname.split("/").pop();
  if (["senate.html", "house.html", "governor.html", "trump-approval.html", "national-averages.html", "election-night.html", "map-maker.html"].includes(page)) {
    const notice = document.createElement("p");
    notice.className = "archive-notice";
    notice.append("Updates paused · ");
    const archiveLink = document.createElement("a");
    archiveLink.href = "archive.html";
    archiveLink.textContent = "2026 prediction archive";
    notice.append(archiveLink);
    document.querySelector("main")?.prepend(notice);
  }

  nav.setAttribute("aria-label", "Primary navigation");
  toggle.setAttribute("aria-label", "Open navigation menu");

  const setOpen = (isOpen, returnFocus = false) => {
    nav.classList.toggle("is-open", isOpen);
    document.documentElement.classList.toggle("mobile-menu-open", isOpen);
    document.body.classList.toggle("mobile-menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    links.inert = !isOpen;
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    if (toggleLabel) toggleLabel.textContent = isOpen ? "Close" : "Menu";
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", event => {
    event.stopPropagation();
    setOpen(!nav.classList.contains("is-open"));
  });

  links.addEventListener("click", event => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("click", event => {
    if (!nav.classList.contains("is-open")) return;
    if (!nav.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false, true);
    }
    if (event.key === "Tab" && nav.classList.contains("is-open")) {
      const controls = [...nav.querySelectorAll('a[href], button')];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  setOpen(false);
});
