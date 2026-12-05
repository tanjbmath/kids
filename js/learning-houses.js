/* Standalone navigation. The village and the home directory use the same lesson screens. */
(() => {
  const cards = [...document.querySelectorAll(".house-card")];
  const marker = document.getElementById("learning-house");
  const header = document.querySelector(".learning-header-inner");
  header.append(document.querySelector("body > .sound-toggle-btn"));

  const filters = document.querySelector(".house-filters");
  filters.addEventListener("click", event => {
    const selected = event.target.closest("button[data-filter]");
    if (!selected) return;
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === selected));
    }
    for (const card of cards) {
      card.hidden = selected.dataset.filter !== "All" && selected.dataset.filter !== card.dataset.subject;
    }
  });

  window.updateLearningHouse = function(name) {
    const screen = document.getElementById("screen-" + name);
    const house = screen.dataset.house;
    if (name !== "results") {
      marker.hidden = !house;
      if (house && house !== marker.dataset.house) {
        const card = cards.find(item => item.dataset.house === house);
        marker.dataset.house = house;
        marker.querySelector("img").src = card.querySelector("img").src;
        marker.querySelector("strong").textContent = card.querySelector("strong").textContent;
        marker.querySelector(".house-caption span").textContent = card.querySelector(".house-caption span").textContent;
      }
    }
    // Moving between screens should also move the keyboard reading position.
    if (name !== "town") {
      const heading = screen.querySelector("h1, h2, .grade-msg, .top-bar");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({preventScroll:true});
      }
    }
  };
})();
