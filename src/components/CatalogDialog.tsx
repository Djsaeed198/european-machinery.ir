import React, { useState } from 'react';
import { api, errorText } from '../api';
import { Dialog } from './Dialog';

export function CatalogDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      await api('/inquiry', 'POST', {
        name,
        phone,
        whatsapp: phone,
        email,
        serviceType: 'درخواست کاتالوگ ۲۰۲۶',
        message: 'درخواست دریافت کاتالوگ جامع تجهیزات و خطوط تولید ۲۰۲۶',
        wantsCatalog: true,
      });
      setState('sent');
    } catch (err) {
      setState('idle');
      setError(errorText(err));
    }
  }

  return (
    <Dialog label="درخواست کاتالوگ" onClose={onClose}>
      {state === 'sent' ? (
        <div className="request" role="status">
          <h2>درخواست شما ثبت شد</h2>
          <p>همکاران ما کاتالوگ را در واتساپ یا ایمیل برایتان می‌فرستند.</p>
          <button type="button" className="btn btn-ink" onClick={onClose}>برگشت به سایت</button>
        </div>
      ) : (
        <form className="request" onSubmit={submit}>
          <h2>کاتالوگ ۲۰۲۶</h2>
          <p>ماشین‌آلات CNC، پرس‌ها و کارخانه‌های آماده‌ی فروش در اتریش و آلمان، با زمان‌بندی تحویل CFR.</p>
          <label className="field">
            <span>نام</span>
            <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>شماره‌ی واتساپ</span>
            <input required type="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className="field">
            <span>ایمیل (اختیاری)</span>
            <input type="email" dir="ltr" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-signal" disabled={state === 'sending'}>
            {state === 'sending' ? 'در حال ارسال…' : 'برایم بفرستید'}
          </button>
        </form>
      )}
    </Dialog>
  );
}
