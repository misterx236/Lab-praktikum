/**
 * Добавляет Authorization: Bearer <token> к защищённому запросу.
 * Возвращает Response — вызывающий сам решает, что делать со статусом.
 * Не завершает сессию автоматически — выход выполняется только при 401
 * на уровне вызывающего кода / контекста.
 */
export async function authorizedFetch(
  path: string,
  token: string,
  init?: RequestInit
): Promise<Response> {
  const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';
  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      Authorization: `Bearer ${token}`,
    },
  });
}