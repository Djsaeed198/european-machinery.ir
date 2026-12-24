import React, { useState } from 'react';
import { type Article, articles } from '../data/articles';
import { comparison, documents, faqs, productionLines, reviews, steps } from '../data/content';
import { projects } from '../data/projects';
import { type Draft, fa, faYear, PHONE, short, whatsapp } from '../format';
import { Dialog } from './Dialog';

interface Inquire {
  onInquire: (d: Draft) => void;
}

const SERVICES = [
  ['تأمین مستقیم از اروپا', 'دسترسی مستقیم به شبکه فروشندگان و کارخانه‌های معتبر اروپا، بدون واسطه.'],
  ['ارزیابی تخصصی', 'بررسی فنی، ارزش‌گذاری و انتخاب مطمئن برای خرید دستگاه دست‌دوم.'],
  ['بازرسی پیش از خرید', 'بازدید و کنترل دقیق دستگاه در محل فروشنده پیش از نهایی‌سازی.'],
  ['سبد کامل ماشین‌آلات', 'از CNC و پرس تا خطوط تولید کامل، متناسب با نیاز هر صنعت.'],
  ['تحویل CFR بنادر ایران', 'مدیریت حمل‌ونقل و تشریفات واردات تا تحویل ایمن در مقصد.'],
  ['مشاوره تا راه‌اندازی', 'همراهی کارشناسان ما از انتخاب دستگاه تا نصب و بهره‌برداری.'],
];

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="services-list">
        <h2>پیش از پرداخت شما چه می‌کنیم</h2>
        <dl>
          {SERVICES.map(([title, text]) => (
            <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </div>
      <table className="compare">
        <caption>خرید مستقیم در برابر واسطه</caption>
        <thead>
          <tr><th scope="col">معیار</th><th scope="col">European Machinery</th><th scope="col">واسطه‌های متفرقه</th></tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.feature}>
              <th scope="row">{short(row.feature)}</th>
              <td data-label="European Machinery">{row.em}</td>
              <td data-label="واسطه‌ها">{row.others}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function ProductionLines({ onInquire }: Inquire) {
  return (
    <section className="section lines" id="production-lines">
      <header>
        <h2>خط تولید کامل، نه فقط یک دستگاه</h2>
        <p>
          خط را در اتریش، آلمان و سراسر اروپا پیدا می‌کنیم، مهندسی‌شده دمونتاژ و بسته‌بندی می‌کنیم، می‌فرستیم و دانش فنی
          راه‌اندازی‌اش را منتقل می‌کنیم.
        </p>
        <button
          type="button"
          className="btn btn-line"
          onClick={() => onInquire({ message: 'درخواست استعلام خط تولید اختصاصی: ', type: 'خط تولید کامل' })}
        >
          خط دیگری لازم دارم
        </button>
      </header>
      <ul>
        {productionLines.map((line) => (
          <li key={line.title}>
            <h3>{line.title}</h3>
            <p>{line.desc}</p>
            <strong>{line.capacity}</strong>
            <button
              type="button"
              className="link"
              aria-label={`استعلام ${line.title}`}
              onClick={() =>
                onInquire({ message: `درخواست مشاوره تخصصی و پیش‌فاکتور برای «${line.title}»`, type: line.title })
              }
            >
              استعلام این خط
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Process() {
  return (
    <section className="section process" id="customs">
      <h2>از مشخصات تا ترخیص</h2>
      <ol className="steps">
        {steps.map((s) => (
          <li key={s.num}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </li>
        ))}
      </ol>
      <div className="docs">
        <div>
          <h3>پنج سندی که با دستگاه می‌آید</h3>
          <p>
            پیش از پست کردن اصل اسناد، نسخه‌ی PDF همه را برای هماهنگی با ترخیص‌کار و کارشناس ثبت سفارش می‌فرستیم.
          </p>
        </div>
        <dl>
          {documents.map((d) => (
            <div key={d.title}><dt>{d.title}</dt><dd>{d.detail}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const PAGE = 8;

export function Projects({ onInquire }: Inquire) {
  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(PAGE);

  const q = query.trim().toLowerCase();
  const found = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      [p.title, p.client, p.origin, p.specs].some((v) => v.toLowerCase().includes(q)),
  );

  return (
    <section className="section projects" id="portfolio">
      <header>
        <h2>دفتر تحویل</h2>
        <p>{fa(projects.length)} دستگاه و خطی که از اروپا به کارخانه‌های ایران رسانده‌ایم.</p>
      </header>
      <div className="filters">
        <label className="field">
          <span>جستجو در پروژه‌ها</span>
          <input
            type="search"
            value={query}
            placeholder="مدل، صنعت یا شهر"
            onChange={(e) => {
              setQuery(e.target.value);
              setCount(PAGE);
            }}
          />
        </label>
        <label className="field">
          <span>نوع</span>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCount(PAGE);
            }}
          >
            <option value="">همه</option>
            {[...new Set(projects.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
      </div>
      <ul className="deliveries">
        {found.slice(0, count).map((p) => (
          <li key={p.id}>
            <span className="deliveries-year">{faYear(p.year)}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.specs}</p>
            </div>
            <p className="deliveries-route">
              <span>از {p.origin}</span>
              <span>{p.client}</span>
            </p>
            <button
              type="button"
              className="link"
              aria-label={`استعلام مشابه ${p.title}`}
              onClick={() => onInquire({ message: `درخواست استعلام برای دستگاه مشابه با «${p.title}»`, type: p.category })}
            >
              استعلام مشابه
            </button>
          </li>
        ))}
      </ul>
      {found.length === 0 && <p className="notice">پروژه‌ای با این مشخصات پیدا نشد.</p>}
      {count < found.length && (
        <button type="button" className="btn btn-outline" onClick={() => setCount(found.length)}>
          دیدن {fa(found.length - count)} مورد دیگر
        </button>
      )}
    </section>
  );
}

export function Reviews() {
  return (
    <section className="section reviews" aria-label="نظر خریداران">
      {reviews.map((r) => (
        <figure key={r.name}>
          <blockquote>«{r.text}»</blockquote>
          <figcaption>
            <strong>{r.name}</strong>
            <span>{r.role}، {r.city}</span>
            <span>{r.device}</span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <header>
        <h2>پرسش‌های خریداران</h2>
        <a href={whatsapp()} target="_blank" rel="noreferrer" className="link">پرسش دیگری دارید؟ در واتساپ بپرسید</a>
      </header>
      <div>
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Articles() {
  const [open, setOpen] = useState<Article | null>(null);
  return (
    <section className="section articles" id="blog">
      <h2>راهنمای خرید و واردات</h2>
      <ul>
        {articles.map((a) => (
          <li key={a.id}>
            <h3><button type="button" onClick={() => setOpen(a)}>{a.title}</button></h3>
            <p>{a.summary}</p>
            <small>{a.date}، {a.readTime}</small>
          </li>
        ))}
      </ul>
      {open && (
        <Dialog label={open.title} onClose={() => setOpen(null)}>
          <article className="article">
            <small>{open.date}، {open.readTime}</small>
            <h2>{open.title}</h2>
            <div>{open.content}</div>
            <a href="#contact" className="btn btn-signal" onClick={() => setOpen(null)}>مشاوره درباره‌ی این موضوع</a>
          </article>
        </Dialog>
      )}
    </section>
  );
}

const FIGURES = [
  ['+۲۰', 'سال تجربه در تجارت ماشین‌آلات'],
  ['+۲۵۰۰', 'دستگاه تأمین‌شده'],
  ['۲۷', 'کشور تحت پوشش'],
];

const ASSURANCES = [
  'دفتر رسمی در وین اتریش و تهران',
  'عضویت در شبکه‌های سورسینگ صنعتی اروپا',
  'امکان بازرسی فیزیکی قبل از تسویه',
  'ارائه کلیه اسناد گمرکی معتبر و EPL',
  'تضمین ساعت کارکرد واقعی در اروپا',
  'پشتیبانی تأمین قطعات یدکی خاص',
];

export function About() {
  return (
    <section className="section about" id="about">
      <div>
        <h2>وین و تهران، دو سر یک خرید</h2>
        <p>
          European Machinery (یوروپین ماشینری) واردکننده و فروشنده‌ی دستگاه‌های صنعتی نو، استوک و دست‌دوم و قطعات و
          تجهیزات صنعتی از اروپا است. ارزیابی، بازاریابی، خرید و بازیافت ماشین‌آلات مستعمل، کارخانه‌ها و دارایی‌های
          صنعتی را در آلمان، اتریش و سراسر اروپا انجام می‌دهیم.
        </p>
        <p>
          با صنایع فرآوری فلز، پلاستیک، چاپ و بسته‌بندی، کارتن‌سازی و خطوط تولید کامل کار می‌کنیم؛ از ماشین‌ابزار مستعمل
          تا خطوط پیشرفته‌ی CNC.
        </p>
        <a href={PHONE.href} className="link">تماس با کارشناس: <bdi dir="ltr">{PHONE.label}</bdi></a>
      </div>
      <div>
        <dl className="figures">
          {FIGURES.map(([n, label]) => (
            <div key={label}><dt>{label}</dt><dd><bdi dir="rtl">{n}</bdi></dd></div>
          ))}
        </dl>
        <ul>{ASSURANCES.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </section>
  );
}
