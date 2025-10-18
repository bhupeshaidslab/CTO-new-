document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector("#primary-navigation");
  const mobileQuery = window.matchMedia("(max-width: 760px)");

  const closeMenu = () => {
    if (!navList) return;
    navList.classList.remove("is-open");
    if (mobileQuery.matches) {
      navList.hidden = true;
    }
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
    }
  };

  const openMenu = () => {
    if (!navList) return;
    navList.hidden = false;
    navList.classList.add("is-open");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "true");
    }
  };

  const syncMenuState = () => {
    if (!navList) return;
    if (mobileQuery.matches) {
      navList.hidden = true;
      navList.classList.remove("is-open");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.disabled = false;
      }
    } else {
      navList.hidden = false;
      navList.classList.remove("is-open");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.disabled = true;
      }
    }
  };

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navList.addEventListener("click", (event) => {
      if (event.target instanceof HTMLElement && event.target.tagName === "A") {
        closeMenu();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navList.classList.contains("is-open")) {
        closeMenu();
        if (navToggle) {
          navToggle.focus();
        }
      }
    });

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", syncMenuState);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(syncMenuState);
    }
    syncMenuState();
  }

  const valueCards = document.querySelectorAll(".value-card[data-animate]");
  const focusReveal = (event) => {
    const card = event.currentTarget;
    if (card instanceof HTMLElement) {
      card.setAttribute("data-visible", "true");
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    valueCards.forEach((card) => {
      card.setAttribute("data-visible", "false");
      observer.observe(card);
      card.addEventListener("focus", focusReveal, { once: true });
    });
  } else {
    valueCards.forEach((card) => {
      card.setAttribute("data-visible", "true");
    });
  }
});
