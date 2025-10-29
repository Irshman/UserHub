export function highlightMatch(name: string, query: string): string {
    if (!query) return name;

    const regex = new RegExp(`(${query})`, 'gi');
    return name.replace(regex, '<mark>$1</mark>');
}