import React, { useState } from 'react';
import { CATEGORIES } from '../categories';
import { brands } from '../data/content';
import { type Draft, fa, dirOf, faYear, isSamplePhoto, modelName, short } from '../format';
import { CONDITIONS, COUNTRIES, type MachineItem } from '../types';

const ALL = '';

interface CatalogProps {
  machines: MachineItem[];
  state: 'loading' | 'ready' | 'error';
  onRetry: () => void;
  onOpen: (m: MachineItem) => void;
  onInquireMachine: (m: MachineItem) => void;
  onInquire: (d: Draft) => void;
}

export function Catalog({ machines, state, onRetry, onOpen, onInquireMachine, onInquire }: CatalogProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(ALL);
  const [country, setCountry] = useState(ALL);
  const [condition, setCondition] = useState(ALL);

  const q = query.trim().toLowerCase();
  const shown = machines.filter(
    (m) =>
      m.category.includes(category) &&
      (!country || m.country === country) &&
      (!condition || m.condition === condition) &&
      [m.title, m.model, m.category, m.city].some((v) => v.toLowerCase().includes(q)),
  );
  const filters = [query.trim(), CATEGORIES.find((c) => c.match === category)?.value, short(country), short(condition)]
    .filter(Boolean)
    .join('، ');
  const reset = () => {
    setQuery('');
    setCategory(ALL);
    setCountry(ALL);
    setCondition(ALL);
  };

  return (
    <section className="section catalog" id="catalog">
      <div className="catalog-head">
        <h2>کاتالوگ ماشین‌آلات</h2>
        <div className="filters">
          <label className="field">
            <span>مدل، نوع یا شهر</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثلاً TRUMPF یا پرس"
            />
          </label>
          <label className="field">
            <span>محل دستگاه</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value={ALL}>همه‌ی کشورها</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{short(c)}</option>)}
            </select>
          </label>
          <label className="field">
            <span>وضعیت</span>
            <select value={condition} onChange={(e) => setCondition(e.target.value)}>
              <option value={ALL}>همه</option>
              {CONDITIONS.map((c) => <option key={c} value={c}>{short(c)}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="tabs" role="group" aria-label="دسته‌بندی">
        <button type="button" aria-pressed={!category} onClick={() => setCategory(ALL)}>
          همه <small>{fa(machines.length)}</small>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.match} type="button" aria-pressed={category === c.match} onClick={() => setCategory(c.match)}>
            {short(c.value)} <small>{fa(machines.filter((m) => m.category.includes(c.match)).length)}</small>
          </button>
        ))}
      </div>

      {state === 'error' && (
        <p className="notice" role="alert">
          کاتالوگ بارگذاری نشد. <button type="button" className="link" onClick={onRetry}>تلاش دوباره</button>
        </p>
      )}
      {state === 'loading' && <p className="notice">در حال بارگذاری کاتالوگ…</p>}
      {state === 'ready' && shown.length === 0 && (
        <p className="notice">
          الان دستگاهی با این مشخصات در کاتالوگ نیست، اما می‌توانیم آن را در اروپا پیدا کنیم.{' '}
          <button type="button" className="link" onClick={() => onInquire({ message: `درخواست تأمین دستگاه: ${filters}` })}>
            درخواست تأمین
          </button>{' '}
          <button type="button" className="link" onClick={reset}>پاک کردن فیلترها</button>
        </p>
      )}

      <ul className="ledger">
        {shown.map((m) => (
          <li key={m.id}>
            <div className="ledger-id">
              <bdi dir="ltr">{m.id.toUpperCase()}</bdi>
              <span>{faYear(m.year)}</span>
            </div>
            <div className="ledger-name">
              <h3>
                <button type="button" onClick={() => onOpen(m)}>
                  <bdi dir="ltr">{modelName(m)}</bdi>
                </button>
              </h3>
              <p>{m.title}</p>
            </div>
            <dl className="ledger-specs">
              {Object.entries(m.specs).slice(0, 2).map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd><bdi dir={dirOf(v)}>{v}</bdi></dd></div>
              ))}
            </dl>
            <div className="ledger-place">
              <strong>{m.city}، {short(m.country)}</strong>
              <span>{short(m.condition)}</span>
            </div>
            {!isSamplePhoto(m) && <img src={m.image} alt={m.title} loading="lazy" />}
            <button type="button" className="btn btn-outline" onClick={() => onInquireMachine(m)}>استعلام قیمت</button>
          </li>
        ))}
      </ul>

      <div className="brands">
        <h3>جستجو بر اساس سازنده</h3>
        <ul dir="ltr">
          {brands.map((b) => (
            <li key={b.name}>
              <button
                type="button"
                title={b.type}
                aria-pressed={q === b.name.toLowerCase()}
                onClick={() => {
                  reset();
                  setQuery(b.name);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {b.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
