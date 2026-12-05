const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export interface AuthUser {
  id: string;
  login: string;
  name: string;
}

export interface AuthCredentials {
  login: string;
  password: string;
}

export interface SignInResponse {
  accessToken: string;
  expiresIn: number;
  user: AuthUser;
}

export interface UserResponse {
  user: AuthUser;
}

export class AuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

export async function signIn(credentials: AuthCredentials): Promise<SignInResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    let message = `Ошибка запроса (${response.status})`;
    try {
      const text = await response.text();
      const data = JSON.parse(text) as { error?: string };
      if (data.error) message = data.error;
    } catch {}
    throw new AuthError(message, response.status);
  }

  return (await response.json()) as SignInResponse;
}

export async function getCurrentUser(token: string): Promise<AuthUser> {
  const response = await fetch(`${API_URL}/auth/me`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    let message = `Ошибка запроса (${response.status})`;
    try {
      const text = await response.text();
      const data = JSON.parse(text) as { error?: string };
      if (data.error) message = data.error;
    } catch {}
    throw new AuthError(message, response.status);
  }

  const data = (await response.json()) as UserResponse;
  return data.user;
}