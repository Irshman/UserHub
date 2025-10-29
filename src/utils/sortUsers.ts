import type { User } from "../types/User";

export function sortUsersByNameLength(users: User[], ascending: boolean): User[] {
  return [...users].sort((a, b) =>
    ascending ? a.name.length - b.name.length : b.name.length - a.name.length
  );
}