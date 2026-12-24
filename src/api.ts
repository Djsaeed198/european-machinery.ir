export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** Calls the site's API and throws a readable (Persian) error on any failure. */
export async function api<T = unknown>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.', 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new ApiError(data?.error || 'خطایی رخ داد. لطفاً دوباره تلاش کنید.', res.status);
  }
  return data as T;
}

export const errorText = (e: unknown): string =>
  e instanceof Error ? e.message : 'خطایی رخ داد. لطفاً دوباره تلاش کنید.';
