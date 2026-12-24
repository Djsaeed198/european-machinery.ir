import React, { useState } from 'react';
import { equipment, ports } from '../data/content';
import { type Draft, fa } from '../format';

type Port = keyof typeof ports;
const DESTINATIONS = ['بندر شهید رجایی (بندرعباس)', 'بندر بوشهر', 'بندر خرمشهر', 'بندر چابهار'];
const CONTAINERS = [
  'کانتینر ۴۰ فوت High Cube (دستگاه‌های استاندارد)',
  'پلتفرم باز Flat Rack (پرس‌های غول‌پیکر و قطعات مرتفع)',
  'کانتینر سقف‌باز Open Top (بارگیری با جرثقیل بالابر)',
  'کانتینر ۲۰ فوت استاندارد (ماشین‌ابزار تک یا قطعات)',
];

export function Costs({ onInquire }: { onInquire: (d: Draft) => void }) {
  const [price, setPrice] = useState(85000);
  const [rate, setRate] = useState(72000);
  const [kind, setKind] = useState(0);
  const base = price * rate;
  const shipping = base * 0.2;
  const duty = base * equipment[kind].duty;
  const total = base + shipping + duty;

  const [origin, setOrigin] = useState(Object.keys(ports)[0] as Port);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [container, setContainer] = useState(CONTAINERS[0]);
  const route = ports[origin];

  return (
    <section className="section costs" id="costs">
      <h2>چقدر می‌شود و کی می‌رسد</h2>

      <div className="cost" id="calculator">
        <div className="cost-form">
          <h3>برآورد هزینه</h3>
          <label className="field">
            <span>قیمت دستگاه در اروپا (یورو)</span>
            <input type="number" min="0" step="5000" dir="ltr" value={price || ''} onChange={(e) => setPrice(Number(e.target.value))} />
          </label>
          <label className="field">
            <span>نرخ حواله‌ی یورو (تومان)؛ نرخ امروز را وارد کنید</span>
            <input type="number" min="0" step="500" dir="ltr" value={rate || ''} onChange={(e) => setRate(Number(e.target.value))} />
          </label>
          <label className="field">
            <span>نوع تجهیزات، برای نرخ تقریبی گمرک</span>
            <select value={kind} onChange={(e) => setKind(Number(e.target.value))}>
              {equipment.map((e, i) => <option key={e.label} value={i}>{e.label}</option>)}
            </select>
          </label>
        </div>
        <div className="receipt" aria-live="polite">
          <dl>
            <div><dt>قیمت خرید</dt><dd>{fa(base)}</dd></div>
            <div><dt>حمل دریایی و بیمه (حدود ۲۰٪)</dt><dd>{fa(shipping)}</dd></div>
            <div><dt>حقوق ورودی گمرک</dt><dd>{fa(duty)}</dd></div>
            <div className="receipt-total"><dt>برآورد کل، تومان</dt><dd>{fa(total)}</dd></div>
          </dl>
          <p>این رقم اولیه است. عدد دقیق به پروفرمای رسمی، وزن کانتینر و تعرفه‌ی EPL بستگی دارد.</p>
          <button
            type="button"
            className="btn btn-ink"
            onClick={() =>
              onInquire({
                message: `درخواست پیش‌فاکتور: قیمت در اروپا ${fa(price)} یورو، نرخ ${fa(rate)} تومان، ${equipment[kind].label}. برآورد سایت: ${fa(total)} تومان`,
              })
            }
          >
            پیش‌فاکتور دقیق می‌خواهم
          </button>
        </div>
      </div>

      <div className="route" id="cfr-calc">
        <div className="route-form">
          <h3>زمان حمل CFR</h3>
          <label className="field">
            <span>بندر مبدأ</span>
            <select value={origin} onChange={(e) => setOrigin(e.target.value as Port)}>
              {Object.keys(ports).map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="field">
            <span>بندر مقصد</span>
            <select value={destination} onChange={(e) => setDestination(e.target.value)}>
              {DESTINATIONS.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="field">
            <span>نوع کانتینر</span>
            <select value={container} onChange={(e) => setContainer(e.target.value)}>
              {CONTAINERS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <div className="route-result" aria-live="polite">
          <strong>{route.days.replace(' الی ', ' تا ').replace(' دریایی', '')}</strong>
          <ol>{route.route.split(' → ').map((leg) => <li key={leg}>{leg}</li>)}</ol>
          <p>{route.tips}</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              onInquire({
                message: `درخواست استعلام حمل CFR از ${origin} به ${destination} با ${container} (مدت تخمینی: ${route.days})`,
                type: 'استعلام حمل دریایی CFR',
              })
            }
          >
            استعلام هزینه‌ی حمل
          </button>
        </div>
      </div>
    </section>
  );
}
