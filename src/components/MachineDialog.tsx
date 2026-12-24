import React from 'react';
import { dirOf, faYear, isSamplePhoto, modelName, short, whatsapp } from '../format';
import type { MachineItem } from '../types';
import { Dialog } from './Dialog';

export function MachineDialog({ machine: m, onClose, onInquire }: {
  machine: MachineItem;
  onClose: () => void;
  onInquire: (m: MachineItem) => void;
}) {
  const rows = [
    ['سال ساخت', faYear(m.year)],
    ['محل دستگاه', `${m.city}، ${short(m.country)}`],
    ['وضعیت', short(m.condition)],
    ...Object.entries(m.specs),
    ['تحویل', m.deliveryTerms],
    ['قیمت', m.price],
  ];
  return (
    <Dialog label={m.title} onClose={onClose}>
      <article className="machine">
        <div className="plate-top"><span>European Machinery</span><bdi dir="ltr">{m.id.toUpperCase()}</bdi></div>
        <h2><bdi dir="ltr">{modelName(m)}</bdi></h2>
        <p className="plate-title">{m.title}</p>
        <p>{m.description}</p>
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><bdi dir={dirOf(v)}>{v}</bdi></dd></div>)}</dl>
        <figure>
          <img src={m.image} alt="" onError={(e) => { e.currentTarget.parentElement!.hidden = true; }} />
          {isSamplePhoto(m) && <figcaption>تصویر نمونه است. عکس و فیلم خود دستگاه را هنگام استعلام می‌فرستیم.</figcaption>}
        </figure>
        <div className="actions">
          <button type="button" className="btn btn-signal" onClick={() => onInquire(m)}>درخواست پیش‌فاکتور</button>
          <a
            className="btn btn-outline"
            target="_blank"
            rel="noreferrer"
            href={whatsapp(`سلام، پیش‌فاکتور دستگاه ${m.title} مدل ${m.model} با شناسه ${m.id} را می‌خواهم.`)}
          >
            پرسش در واتساپ
          </a>
        </div>
      </article>
    </Dialog>
  );
}
