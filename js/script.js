'use strict';

const searchInput = document.querySelector('#search-input');
const ideaForm = document.querySelector('#idea-form');
const ideaInput = document.querySelector('#idea-input');
const list = document.querySelector('#ideas-list');
const count = document.querySelector('#favorite-count');
const status = document.querySelector('#board-status');

function updateCount() {
  count.textContent = list.querySelectorAll('.fav-button.is-favorite').length;
}

// Задание 1. Фильтрация карточек при вводе текста
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  const cards = list.querySelectorAll('.idea-card');

  cards.forEach((card) => {
    const title = (card.dataset.title || '').toLowerCase();
    const isMatch = title.includes(query);
    card.classList.toggle('is-hidden', !isMatch);
  });
});

// Задание 2. Сброс поиска по нажатию Escape
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    searchInput.value = '';
    searchInput.dispatchEvent(new Event('input'));
  }
});

// Задание 3. Добавление новой карточки через форму
ideaForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = ideaInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.className = 'idea-card';
  li.dataset.title = text;

  const span = document.createElement('span');
  span.textContent = text;

  const favButton = document.createElement('button');
  favButton.type = 'button';
  favButton.className = 'fav-button';
  favButton.setAttribute('aria-pressed', 'false');
  favButton.textContent = '☆';

  li.append(span, favButton);
  list.append(li);

  ideaInput.value = '';
  searchInput.dispatchEvent(new Event('input'));
});

// Задание 4. Переключение избранного через делегирование событий
list.addEventListener('click', (event) => {
  const favButton = event.target.closest('.fav-button');
  if (!favButton) return;

  const isFavorite = favButton.classList.toggle('is-favorite');
  favButton.setAttribute('aria-pressed', String(isFavorite));
  favButton.textContent = isFavorite ? '★' : '☆';

  updateCount();
});
