export interface User {
  id: string;
  username: string;
  balance: number;
}

const MOCK_USERS: User[] = [
  { id: "2301974021", username: "Pengguna", balance: 17000 },
  { id: "2301974022", username: "Teman1", balance: 50000 },
];

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));


export async function searchUserById(id: string): Promise<User | null> {
  await delay();
  return MOCK_USERS.find((u) => u.id === id) ?? null;
}