import './styles/style.scss'
import { getUsers } from './api'
import { sortUsersByNameLength } from './utils/sortUsers';
import { highlightMatch } from './utils/highlightMatch';
import type { User } from "./types/User";
import { getFavorites, setFavorites } from './utils/favoriteUsers';
import { updateStats } from './utils/updateStats';
import spriteUrl from './img/sprite.svg';

const app = document.querySelector<HTMLDivElement>('#app')!;

let userData: User[] = [];
let isAscending: boolean = true;
let currentFilter: string = '';
let favoriteUsers: number[] = getFavorites();



function renderLayout() {
  app.innerHTML = `
    <section>
      <div class="controls">
      <svg class="icon"><use xlink:href="${spriteUrl}#search"></use></svg>
        <input
          type="text"
          id="filterInput"
          placeholder="Filter by name..."
        />
        <button id="sortBtn" class="accent-button">
          <span>Sort by Length</span> <svg class="icon icon-sort"><use xlink:href="${spriteUrl}#sort"></use></svg>
        </button>
      </div>

      <div id="stats" class="stats">
      </div>

      <div class="user-list">
        <p>Loading users...</p>
      </div>
    </section>
  `;

  const sortButton = document.querySelector<HTMLButtonElement>('#sortBtn');
  const filterInput = document.querySelector<HTMLInputElement>('#filterInput');

  sortButton?.addEventListener('click', handleSort);
  filterInput?.addEventListener('input', handleFilter);
}

function renderUserList(users: User[]) {
  const filteredUsers = users.filter(user => user.name.toLowerCase().includes(currentFilter.toLowerCase()));
  const totalGradients: number = 10;

  const cards = filteredUsers.map((user, index) => {
    const firstLetter = user.name.charAt(0).toUpperCase();

    const gradientIndex = (index % totalGradients) + 1;
    const gradientClass = `gradient-${gradientIndex}`;

    return `
      <article class="user-card ${gradientClass}" data-user-id="${user.id}">
        <div class="user-card__header">
          <div class="user-card__avatar">${firstLetter}</div>
          <div class="user-card__info">
            <h3 class="user-card__name">${highlightMatch(user.name, currentFilter)}</h3>
            <div class="user-card__city"><svg class="icon icon-city"><use xlink:href="${spriteUrl}#location"></use></svg>${user.address.city}</div>
          </div>
        </div>
        
        <div class="user-card__body">
          <div class="user-card__email"><a href="mailto:${user.email}"><svg class="icon icon-mail"><use xlink:href="${spriteUrl}#mail"></use></svg>${user.email}</a></div>
        </div>
        
        <div class="user-card__footer">
          <button class="user-card__btn favorite-btn">
          ${
            favoriteUsers.includes(user.id)
              ? `<svg class="icon icon-star-fill"><use href="${spriteUrl}#star-fill"></use></svg>`
              : `<svg class="icon icon-star"><use href="${spriteUrl}#star"></use></svg>`
          }
          </button>
          <a class="user-card__view" href="#"><span>View Profile</span><svg class="icon icon-arrow"><use xlink:href="${spriteUrl}#arrow"></use></svg></a>
        </div>
      </article>
    `
  }).join('');

  const userListContainer = document.querySelector<HTMLDivElement>('.user-list')!;
  userListContainer.innerHTML = cards || '<p>No users found</p>';

  updateStats(users.length, filteredUsers.length, favoriteUsers.length);

  const favoriteButtons = document.querySelectorAll<HTMLButtonElement>('.favorite-btn');
  favoriteButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const userId = Number((btn.closest('.user-card') as HTMLElement).dataset.userId);
      toggleFavorite(userId);
    })
  })
}

async function initRender() {
  renderLayout();
  userData = await getUsers();
  renderUserList(userData);
}

function handleSort() {
  isAscending = !isAscending;
  const sorted = sortUsersByNameLength(userData, isAscending);
  renderUserList(sorted);
}

function handleFilter(event: Event) {
  const input = event?.target as HTMLInputElement;
  currentFilter = input.value;
  renderUserList(userData);
}

function toggleFavorite(userId: number) {
  if (favoriteUsers.includes(userId)) {
    favoriteUsers = favoriteUsers.filter(id => id !== userId);
  } else {
    favoriteUsers.push(userId);
  }
  setFavorites(favoriteUsers);
  renderUserList(userData);
}

initRender()