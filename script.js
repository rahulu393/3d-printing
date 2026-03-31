const revealItems = document.querySelectorAll(".reveal");
const topbar = document.querySelector(".topbar");
const materialCards = document.querySelectorAll(".material-card");
const actionButtons = document.querySelectorAll(
  ".primary-button, .secondary-button, .ghost-button, .price-card button"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
  revealObserver.observe(item);
});

window.addEventListener("scroll", () => {
  topbar.classList.toggle("scrolled", window.scrollY > 24);
});

materialCards.forEach((card) => {
  const setActiveCard = () => {
    materialCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
  };

  card.addEventListener("mouseenter", setActiveCard);
  card.addEventListener("focus", setActiveCard);
  card.addEventListener("click", setActiveCard);
});

actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.96)" },
        { transform: "scale(1)" },
      ],
      {
        duration: 220,
        easing: "ease-out",
      }
    );
  });
});
