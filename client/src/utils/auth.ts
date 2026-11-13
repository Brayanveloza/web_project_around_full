import type { UserData } from "../types/types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

interface SignInResponse {
  token: string;
  user: UserData;
}

async function checkResponse<T>(res: Response): Promise<T> {
  if (res.ok) {
    return res.json();
  }

  throw new Error(`Error: ${res.status}`);
}

export function register(email: string, password: string): Promise<UserData> {
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then((res) => checkResponse<UserData>(res));
}

export function authorize(
  email: string,
  password: string
): Promise<SignInResponse> {
  return fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then((res) => checkResponse<SignInResponse>(res));
}