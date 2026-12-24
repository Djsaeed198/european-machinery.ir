import React, { useEffect, useState } from 'react';
import { api, errorText } from '../api';
import { type Draft, EMAIL, modelName, PHONE, PHONE_AT, whatsapp } from '../format';
import type { MachineItem } from '../types';

const TYPES = [
  'تراش و فرز CNC',
  'پرس‌های هیدرولیک و مکانیکی',
  'برش لیزر فایبر صنعتی',
  'رباتیک و اتوماسیون صنعتی',
  'خط تولید کامل',
  'بسته‌بندی و کارتن‌سازی',
  'صنایع پلاستیک و چاپ',
  'کمپرسورهای هوا',
  'سایر تجهیزات صنعتی',
];
const CONDITIONS = ['دست‌دوم با برگه کارشناسی', 'استوک کارخانه‌ای', 'نو با وارانتی', 'فرقی ندارد'];
const BUDGETS = ['کمتر از ۱ میلیارد تومان', '۱ تا ۳ میلیارد تومان', '۳ تا ۵ میلیارد تومان', 'بیش از ۵ میلیارد تومان'];

/** `draft` is a new object each time the visitor starts an inquiry elsewhere on the page. */
export function Contact({ draft }: { draft: Draft | null }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [wa, setWa] = useState('');
  const [type, setType] = useState(TYPES[0]);
  const [condition, setCondition] = useState(CONDITIONS[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [message, setMessage] = useState('');
  const [wantsCatalog, setWantsCatalog] = useState(true);
  const [machine, setMachine] = useState<MachineItem>();
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!draft) return;
    setMessage(draft.message);
    if (draft.type) setType(draft.type);
    setMachine(draft.machine);
    setState('idle');
    setError('');
  }, [draft]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      await api('/inquiry', 'POST', {
        name,
        phone,
        whatsapp: wa,
        budget,
        serviceType: `خرید ${type} (${condition})`,
        category: type,
        machineId: machine?.id,
        machineTitle: machine && `${machine.title} (${modelName(machine)})`,
        message: message || `درخواست استعلام قیمت برای ${type}`,
        wantsCatalog,
      });
      setState('sent');
      setMessage('');
      setMachine(undefined);
    } catch (err) {
      setState('idle');
      setError(errorText(err));
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-copy">
        <h2>مشخصات را بفرستید، دستگاه را پیدا می‌کنیم.</h2>
        <dl>
          <div><dt>دفتر تهران، میدان ونک</dt><dd><a href={PHONE.href}><bdi dir="ltr">{PHONE.label}</bdi></a></dd></div>
          <div><dt>دفتر وین</dt><dd><a href={PHONE_AT.href}><bdi dir="ltr">{PHONE_AT.label}</bdi></a></dd></div>
          <div><dt>واتساپ</dt><dd><a href={whatsapp()} target="_blank" rel="noreferrer">شروع گفتگو</a></dd></div>
          <div><dt>ایمیل</dt><dd><a href={`mailto:${EMAIL}`}><bdi dir="ltr">{EMAIL}</bdi></a></dd></div>
          <div><dt>ساعت مراجعه</dt><dd>شنبه تا چهارشنبه، ۹ تا ۱۷</dd></div>
        </dl>
        <iframe
          title="نقشه‌ی دفتر تهران، میدان ونک"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12948.33758369225!2d51.399587!3d35.759325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e070e1c22a36b%3A0x6b8bc6b16e45f917!2sVanak%20Square%2C%20Tehran!5e0!3m2!1sen!2s!4v1714652400000!5m2!1sen!2s"
        />
      </div>

      {state === 'sent' ? (
        <div className="order" role="status">
          <h3>استعلام شما ثبت شد.</h3>
          <p>کارشناسان تهران و وین با شما تماس می‌گیرند.</p>
          <button type="button" className="link" onClick={() => setState('idle')}>ثبت یک استعلام دیگر</button>
        </div>
      ) : (
        <form className="order" onSubmit={submit}>
          <h3>برگه‌ی استعلام</h3>
          {machine && (
            <p className="order-machine">
              برای <bdi dir="ltr">{modelName(machine)}</bdi>{' '}
              <button type="button" className="link" onClick={() => { setMachine(undefined); setMessage(''); }}>حذف</button>
            </p>
          )}
          <label className="field field-wide">
            <span>نام شما یا کارخانه</span>
            <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>شماره تماس</span>
            <input required type="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className="field">
            <span>واتساپ (اختیاری)</span>
            <input type="tel" dir="ltr" value={wa} onChange={(e) => setWa(e.target.value)} />
          </label>
          <label className="field field-wide">
            <span>نوع دستگاه</span>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {!TYPES.includes(type) && <option>{type}</option>}
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="field">
            <span>وضعیت</span>
            <select value={condition} onChange={(e) => setCondition(e.target.value)}>
              {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="field">
            <span>بودجه‌ی تقریبی</span>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label className="field field-wide">
            <span>ظرفیت، ابعاد، مدل یا هر توضیح دیگر</span>
            <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <label className="check field-wide">
            <input type="checkbox" checked={wantsCatalog} onChange={(e) => setWantsCatalog(e.target.checked)} />
            کاتالوگ و لیست قیمت را هم برایم بفرستید
          </label>
          {error && <p className="form-error field-wide" role="alert">{error}</p>}
          <button type="submit" className="btn btn-signal field-wide" disabled={state === 'sending'}>
            {state === 'sending' ? 'در حال ارسال…' : 'ارسال استعلام'}
          </button>
        </form>
      )}
    </section>
  );
}
