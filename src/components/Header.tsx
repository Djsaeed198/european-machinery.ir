import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PHONE } from '../format';

const LINKS = [
  ['#catalog', 'کاتالوگ'],
  ['#production-lines', 'خطوط تولید'],
  ['#customs', 'مراحل و اسناد'],
  ['#costs', 'هزینه و حمل'],
  ['#portfolio', 'پروژه‌ها'],
  ['#blog', 'مقالات'],
  ['#about', 'درباره ما'],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a href="#top" className="logo">
        <img src="/images/logo.webp" width={400} height={151} alt="European Machinery" />
      </a>
      <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="منوی اصلی">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <a href={PHONE.href} className="header-phone"><bdi dir="ltr">{PHONE.label}</bdi></a>
      <a href="#contact" className="btn btn-signal header-cta">ثبت استعلام</a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? 'بستن منو' : 'باز کردن منو'}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
