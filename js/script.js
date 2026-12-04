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

// Задание 1 (пункт 4). Фильтрация карточек по событию input без учёта регистра
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const cards = list.querySelectorAll(".idea-card");

  cards.forEach((card) => {
    const title = (card.dataset.title || "").toLowerCase();
    card.classList.toggle("is-hidden", !title.includes(query));
  });
});

// Задание 2 (пункт 5). Очистка поля поиска и восстановление карточек по Escape
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
  }
});

// Задание 3 (пункт 6). Создание новой карточки при отправке формы с учётом фильтра
ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = ideaInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "idea-card";
  li.dataset.title = text;

  const span = document.createElement("span");
  span.textContent = text;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "fav-button";
  button.setAttribute("aria-pressed", "false");
  button.textContent = "☆";

  li.append(span, button);
  list.append(li);

  ideaInput.value = "";
  searchInput.dispatchEvent(new Event("input"));
});

// Задание 4 (пункт 7). Делегирование клика на список для переключения избранного
list.addEventListener("click", (event) => {
  const button = event.target.closest(".fav-button");
  if (!button) return;

  const isFavorite = button.classList.toggle("is-favorite");
  button.setAttribute("aria-pressed", String(isFavorite));
  button.textContent = isFavorite ? "★" : "☆";

  updateCount();
});
