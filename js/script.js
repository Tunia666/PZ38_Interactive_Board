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

function filterCards() {
  const query = searchInput.value.trim().toLowerCase();
  list.querySelectorAll(".idea-card").forEach((card) => {
    const title = (card.dataset.title || "").toLowerCase();
    card.classList.toggle("is-hidden", !title.includes(query));
  });
}

searchInput.addEventListener("input", filterCards);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
    status.textContent = "Поиск очищен.";
  }
});

ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = ideaInput.value.trim();
  if (!title) {
    status.textContent = "Введите текст идеи.";
    return;
  }

  const card = document.createElement("li");
  card.className = "idea-card";
  card.dataset.title = title;

  const span = document.createElement("span");
  span.textContent = title;

  const button = document.createElement("button");
  button.className = "fav-button";
  button.type = "button";
  button.setAttribute("aria-pressed", "false");
  button.textContent = "☆";

  card.append(span, button);
  list.append(card);

  ideaInput.value = "";
  status.textContent = `Идея «${title}» добавлена.`;
  filterCards();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest(".fav-button");
  if (!button || !list.contains(button)) return;

  const isFav = button.classList.toggle("is-favorite");
  button.setAttribute("aria-pressed", String(isFav));
  button.textContent = isFav ? "★" : "☆";
  updateCount();
});