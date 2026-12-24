"use strict";

const searchInput = document.querySelector("#search-input");
const ideaForm = document.querySelector("#idea-form");
const ideaInput = document.querySelector("#idea-input");
const list = document.querySelector("#ideas-list");
const count = document.querySelector("#favorite-count");
const status = document.querySelector("#board-status");

function updateCount() {
  count.textContent = list.querySelectorAll(".fav-button.is-favorite").length;
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const cards = list.querySelectorAll(".idea-card");
  let visibleCount = 0;

  for (const card of cards) {
    const title = (card.dataset.title || "").toLowerCase();
    const isMatch = title.includes(query);
    card.classList.toggle("is-hidden", !isMatch);
    if (isMatch) visibleCount += 1;
  }

  if (status) {
    status.textContent =
      visibleCount > 0
        ? `Показано идей: ${visibleCount}`
        : "По вашему запросу ничего не найдено.";
  }
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
  }
});

ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = ideaInput.value.trim();

  if (title === "") {
    if (status) status.textContent = "Введите текст идеи.";
    return;
  }

  const card = document.createElement("li");
  card.className = "idea-card";
  card.dataset.title = title;

  const textSpan = document.createElement("span");
  textSpan.textContent = title;

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "fav-button";
  favButton.setAttribute("aria-pressed", "false");
  favButton.textContent = "☆";

  card.append(textSpan, favButton);
  list.append(card);

  ideaInput.value = "";
  searchInput.dispatchEvent(new Event("input"));
  if (status) status.textContent = `Идея «${title}» добавлена.`;
});

list.addEventListener("click", (event) => {
  const favButton = event.target.closest(".fav-button");
  if (!favButton) return;

  const isFavorite = favButton.classList.toggle("is-favorite");
  favButton.setAttribute("aria-pressed", String(isFavorite));
  favButton.textContent = isFavorite ? "★" : "☆";
  updateCount();
});

updateCount();
