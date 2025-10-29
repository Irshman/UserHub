import type { User } from "./types/User";

export async function getUsers(): Promise<User[]> {
    let response  = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response .ok) {
        throw new Error('Failed to fetch users');
    }

    let userList = await response.json();

    return userList.map((user: any) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        address: {
        city: user.address.city
        }
    }));;
}
