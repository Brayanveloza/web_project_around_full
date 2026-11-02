const BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

interface AuthUserResponse {
  data: {
    _id: string;
    email: string;
  };
}

interface SignInResponse {
  token: string;
}

async function checkResponse<T>(res: Response): Promise<T> {
  if (res.ok) {
    return res.json();
  }

  throw new Error(`Error: ${res.status}`);
}

export function register(
  email: string,
  password: string
): Promise<AuthUserResponse> {
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then((res) => checkResponse<AuthUserResponse>(res));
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

export function checkToken(token: string): Promise<AuthUserResponse> {
  return fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then((res) => checkResponse<AuthUserResponse>(res));
}