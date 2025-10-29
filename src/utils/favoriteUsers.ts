const FAVORITES_KEY = 'favoriteUsers';

export function getFavorites(): number[] {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function setFavorites(favorites: number[]): void {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}