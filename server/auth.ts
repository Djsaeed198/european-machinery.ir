import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const COOKIE = 'em_admin';
const SESSION_MS = 12 * 60 * 60 * 1000;

const password = process.env.ADMIN_PASSWORD || '';
const configured = password.length >= 12;
// Without ADMIN_SESSION_SECRET, sessions simply end when the server restarts.
const secret = process.env.ADMIN_SESSION_SECRET || randomBytes(32).toString('hex');

const sign = (value: string) =>
  createHmac('sha256', `${secret}:${password}`).update(value).digest('hex');

function safeEqual(a: string, b: string): boolean {
  // Compare fixed-length digests, so neither content nor length leaks through timing.
  const digest = (v: string) => createHmac('sha256', secret).update(v).digest();
  return timingSafeEqual(digest(a), digest(b));
}

function readCookie(req: Request): string {
  const pair = (req.headers.cookie || '').split(';').find(c => c.trim().startsWith(`${COOKIE}=`));
  return pair ? pair.trim().slice(COOKIE.length + 1) : '';
}

function isAdmin(req: Request): boolean {
  if (!configured) return false;
  const [expires, signature] = readCookie(req).split('.');
  return Boolean(expires && signature) && safeEqual(signature, sign(expires)) && Number(expires) > Date.now();
}

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/api',
});

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (isAdmin(req)) return next();
  res.status(401).json({ ok: false, error: 'برای این کار باید وارد پنل مدیریت شوید.' });
}

export function session(req: Request, res: Response) {
  res.json({ ok: true, authenticated: isAdmin(req) });
}

export function login(req: Request, res: Response) {
  if (!configured) {
    return res.status(503).json({
      ok: false,
      error: 'پنل مدیریت فعال نیست. ADMIN_PASSWORD را با حداقل ۱۲ نویسه روی سرور تنظیم کنید.',
    });
  }
  if (!safeEqual(String(req.body?.password ?? ''), password)) {
    return res.status(401).json({ ok: false, error: 'رمز عبور درست نیست.' });
  }
  const expires = String(Date.now() + SESSION_MS);
  res.cookie(COOKIE, `${expires}.${sign(expires)}`, { ...cookieOptions(), maxAge: SESSION_MS });
  res.json({ ok: true });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie(COOKIE, cookieOptions());
  res.json({ ok: true });
}

/** Per-IP limit held in memory. */
export function rateLimit(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  setInterval(() => {
    const now = Date.now();
    for (const [ip, h] of hits) if (h.reset <= now) hits.delete(ip);
  }, windowMs).unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const ip = req.ip || 'unknown';
    const current = hits.get(ip);
    const hit = current && current.reset > now ? current : { count: 0, reset: now + windowMs };
    hit.count += 1;
    hits.set(ip, hit);
    if (hit.count <= max) return next();
    res.setHeader('Retry-After', Math.ceil((hit.reset - now) / 1000));
    res.status(429).json({ ok: false, error: 'تعداد درخواست‌ها زیاد است. چند دقیقه دیگر دوباره تلاش کنید.' });
  };
}
