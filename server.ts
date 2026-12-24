import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { login, logout, rateLimit, requireAdmin, session } from './server/auth';
import { seedMachines } from './server/seed';
import { JsonStore } from './server/store';
import * as validate from './server/validate';
import { INQUIRY_STATUSES, type InquiryItem, type MachineItem } from './src/types';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(root, process.env.DATA_DIR || 'data');
const PORT = Number(process.env.PORT) || 3000;
const MINUTE = 60_000;

const machines = new JsonStore<MachineItem>(dataDir, 'machines', seedMachines);
const inquiries = new JsonStore<InquiryItem>(dataDir, 'inquiries', []);

const newId = (prefix: string) => `${prefix}-${randomUUID().slice(0, 8)}`;
const notFound = (res: Response, error: string) => res.status(404).json({ ok: false, error });

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  // How many reverse proxies stand in front (nginx, Cloud Run, ...); needed for real client IPs.
  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const api = express.Router();
  api.use(express.json({ limit: '50kb' }));
  api.use((_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // ---- Admin session ----
  api.get('/admin/session', session);
  api.post('/admin/login', rateLimit(10, 15 * MINUTE), login);
  api.post('/admin/logout', logout);

  // ---- Machines ----
  api.get('/machines', (_req, res) => {
    res.json({ ok: true, count: machines.all().length, machines: machines.all() });
  });

  api.get('/machines/:id', (req, res) => {
    const machine = machines.find(req.params.id);
    if (!machine) return notFound(res, 'دستگاه مورد نظر یافت نشد.');
    res.json({ ok: true, machine });
  });

  api.post('/machines', requireAdmin, (req, res) => {
    const input = validate.machine(req.body);
    if (typeof input === 'string') return res.status(400).json({ ok: false, error: input });
    const machine = { id: newId('em'), ...input };
    machines.add(machine);
    res.status(201).json({ ok: true, machine });
  });

  api.put('/machines/:id', requireAdmin, (req: Request<{ id: string }>, res: Response) => {
    const current = machines.find(req.params.id);
    if (!current) return notFound(res, 'دستگاه یافت نشد.');
    const input = validate.machine({ ...current, ...req.body });
    if (typeof input === 'string') return res.status(400).json({ ok: false, error: input });
    res.json({ ok: true, machine: machines.update(current.id, input) });
  });

  api.delete('/machines/:id', requireAdmin, (req: Request<{ id: string }>, res: Response) => {
    if (!machines.remove(req.params.id)) return notFound(res, 'دستگاه یافت نشد.');
    res.json({ ok: true });
  });

  // ---- Inquiries ----
  api.post('/inquiry', rateLimit(8, 10 * MINUTE), (req, res) => {
    const body = req.body ?? {};
    const name = validate.text(body.name, 150);
    const phone = validate.phone(body.phone);
    if (!name) return res.status(400).json({ ok: false, error: 'لطفاً نام خود را وارد کنید.' });
    if (!phone) return res.status(400).json({ ok: false, error: 'شماره تماس معتبر نیست.' });

    const optional = (value: unknown, max: number) => validate.text(value, max) || undefined;
    const inquiry: InquiryItem = {
      id: newId('inq'),
      name,
      phone,
      whatsapp: optional(body.whatsapp, 40),
      email: optional(body.email, 200),
      company: optional(body.company, 200),
      serviceType: validate.text(body.serviceType, 200) || 'خرید ماشین‌آلات نو و دست‌دوم',
      category: optional(body.category, 100),
      machineId: optional(body.machineId, 50),
      machineTitle: optional(body.machineTitle, 200),
      message: validate.text(body.message, 3000) || 'درخواست استعلام قیمت و مشاوره فنی',
      budget: optional(body.budget, 100),
      wantsCatalog: body.wantsCatalog === true || undefined,
      status: 'جدید',
      createdAt: new Date().toISOString(),
    };
    inquiries.add(inquiry);
    // Customer details stay out of the logs.
    console.log(`[inquiry] ${inquiry.id}`);
    res.status(201).json({ ok: true, inquiryId: inquiry.id });
  });

  api.get('/inquiries', requireAdmin, (_req, res) => {
    res.json({ ok: true, count: inquiries.all().length, inquiries: inquiries.all() });
  });

  api.put('/inquiries/:id/status', requireAdmin, (req: Request<{ id: string }>, res: Response) => {
    const status = INQUIRY_STATUSES.find(s => s === req.body?.status);
    if (!status) return res.status(400).json({ ok: false, error: 'وضعیت معتبر نیست.' });
    const inquiry = inquiries.update(req.params.id, { status });
    if (!inquiry) return notFound(res, 'استعلام یافت نشد.');
    res.json({ ok: true, inquiry });
  });

  api.delete('/inquiries/:id', requireAdmin, (req: Request<{ id: string }>, res: Response) => {
    if (!inquiries.remove(req.params.id)) return notFound(res, 'استعلام یافت نشد.');
    res.json({ ok: true });
  });

  api.use((_req, res) => notFound(res, 'مسیر یافت نشد.'));
  app.use('/api', api);

  // ---- Website ----
  const dist = path.join(root, 'dist');
  const built = existsSync(path.join(dist, 'index.html'));
  if (process.env.NODE_ENV === 'production' && built) {
    app.use('/assets/build', express.static(path.join(dist, 'assets/build'), { immutable: true, maxAge: '1y' }));
    app.use(express.static(dist, { maxAge: '1h', setHeaders: (res, file) => {
      if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    } }));
    app.get('*', (req, res) => {
      // A missing file is a 404, not the home page.
      if (path.extname(req.path)) return res.status(404).type('text').send('Not found');
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(dist, 'index.html'));
    });
  } else {
    if (process.env.NODE_ENV === 'production') {
      console.warn('dist/ is missing: run "npm run build". Serving with the slower dev server for now.');
    }
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
    app.use(vite.middlewares);
  }

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error(err);
    res.status(status).json({ ok: false, error: status === 500 ? 'خطای سرور. لطفاً دوباره تلاش کنید.' : 'درخواست معتبر نیست.' });
  });

  app.listen(PORT, '0.0.0.0', () => console.log(`European Machinery: http://localhost:${PORT}`));
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
