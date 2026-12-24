import React, { useState } from 'react';
import { dirOf, faYear, modelName, short } from '../format';
import type { MachineItem } from '../types';

interface HeroProps {
  machines: MachineItem[];
  onInquire: (m: MachineItem) => void;
  onOpen: (m: MachineItem) => void;
  onCatalogRequest: () => void;
}

export function Hero({ machines, onInquire, onOpen, onCatalogRequest }: HeroProps) {
  const [picked, setPicked] = useState(0);
  const featured = machines.filter((m) => m.featured).slice(0, 5);
  const list = featured.length ? featured : machines.slice(0, 5);
  const machine = list[Math.min(picked, list.length - 1)];

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>اول پلاک را می‌خوانیم، بعد می‌خریم.</h1>
        <p>
          واردات مستقیم ماشین‌آلات صنعتی نو و دست‌دوم از اروپا. دستگاه را در محل فروشنده در آلمان و اتریش بازرسی
          می‌کنیم و با شرایط CFR در بنادر ایران تحویل می‌دهیم.
        </p>
        <div className="actions">
          <a href="#catalog" className="btn btn-signal">دیدن کاتالوگ</a>
          <button type="button" className="btn btn-line" onClick={onCatalogRequest}>دریافت کاتالوگ ۲۰۲۶</button>
        </div>
      </div>

      <div className="plate-wrap">
        <div className="plate" aria-live="polite">
          {machine && (
            <div className="plate-face" key={machine.id}>
              <div className="plate-top">
                <span>European Machinery</span>
                <bdi dir="ltr">{machine.id.toUpperCase()}</bdi>
              </div>
              <bdi dir="ltr" className="plate-model">{modelName(machine)}</bdi>
              <p className="plate-title">{machine.title}</p>
              <dl>
                <div><dt>سال ساخت</dt><dd>{faYear(machine.year)}</dd></div>
                <div><dt>محل دستگاه</dt><dd>{machine.city}، {short(machine.country)}</dd></div>
                <div><dt>وضعیت</dt><dd>{short(machine.condition)}</dd></div>
                {Object.entries(machine.specs).slice(0, 3).map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd><bdi dir={dirOf(v)}>{v}</bdi></dd></div>
                ))}
              </dl>
              <div className="plate-actions">
                <button type="button" className="btn btn-ink" onClick={() => onInquire(machine)}>استعلام همین دستگاه</button>
                <button type="button" className="link" onClick={() => onOpen(machine)}>همه‌ی مشخصات</button>
              </div>
            </div>
          )}
        </div>
        <div className="plate-picker" role="group" aria-label="انتخاب دستگاه برای نمایش روی پلاک">
          {list.map((m) => (
            <button key={m.id} type="button" aria-pressed={m === machine} onClick={() => setPicked(list.indexOf(m))}>
              <bdi dir="ltr">{m.model.split(' ')[0]}</bdi>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
