import { AuthError } from './auth';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  token: string;
}

export async function apiFetch<T>(
  path: string,
  { method = 'GET', body, token }: ApiRequestOptions
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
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

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}