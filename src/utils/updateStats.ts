export function updateStats(total: number, filtered: number, favorites: number) {
  const statsContainer = document.querySelector<HTMLDivElement>('#stats');
  if (!statsContainer) return;

  statsContainer.innerHTML = `
    <div class="stats__item">
      <span class="stats__value">${filtered}</span>
      <span class="stats__title">User Found</span>
    </div>
    <div class="stats__item">
      <span class="stats__value">${favorites}</span>
      <span class="stats__title">Favorites</span>
    </div>
    <div class="stats__item">
      <span class="stats__value">${total}</span>
      <span class="stats__title">Total Profiles</span>
    </div>
  `;
}
