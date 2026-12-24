import React, { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { api } from './api';
import { Catalog } from './components/Catalog';
import { CatalogDialog } from './components/CatalogDialog';
import { Contact } from './components/Contact';
import { Costs } from './components/Costs';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MachineDialog } from './components/MachineDialog';
import { About, Articles, Faq, Process, ProductionLines, Projects, Reviews, Services } from './components/Sections';
import { type Draft, EMAIL, modelName, PHONE, whatsapp } from './format';
import type { MachineItem } from './types';

// Visitors never need the admin code, so it is downloaded only when opened.
const AdminPanel = lazy(() => import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel })));

export default function App() {
  const [machines, setMachines] = useState<MachineItem[]>([]);
  const [catalogState, setCatalogState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [selected, setSelected] = useState<MachineItem | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);

  const loadMachines = async () => {
    try {
      const data = await api<{ machines: MachineItem[] }>('/machines');
      setMachines(data.machines);
      setCatalogState('ready');
    } catch (err) {
      console.error('Error fetching machines:', err);
      setCatalogState('error');
    }
  };
  useEffect(() => {
    loadMachines();
  }, []);

  const inquire = (next: Draft) => {
    setSelected(null);
    setDraft({ ...next });
    // Wait for a closing dialog to hand scrolling back to the page.
    requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }));
  };
  const inquireMachine = (machine: MachineItem) =>
    inquire({
      message: `درخواست قیمت و پیش‌فاکتور (CFR) برای ${machine.title} (${modelName(machine)})، کد ${machine.id}`,
      type: machine.category,
      machine,
    });

  return (
    <>
      <Header />
      <main>
        <Hero
          machines={machines}
          onInquire={inquireMachine}
          onOpen={setSelected}
          onCatalogRequest={() => setRequestOpen(true)}
        />
        <Catalog
          machines={machines}
          state={catalogState}
          onRetry={loadMachines}
          onOpen={setSelected}
          onInquireMachine={inquireMachine}
          onInquire={inquire}
        />
        <Services />
        <ProductionLines onInquire={inquire} />
        <Process />
        <Costs onInquire={inquire} />
        <Projects onInquire={inquire} />
        <Reviews />
        <Faq />
        <Articles />
        <About />
        <Contact draft={draft} />
      </main>

      <footer className="site-footer">
        <img src="/images/logo.webp" width={400} height={151} alt="European Machinery" loading="lazy" />
        <p>
          <a href={PHONE.href}><bdi dir="ltr">{PHONE.label}</bdi></a>
          <a href={`mailto:${EMAIL}`}><bdi dir="ltr">{EMAIL}</bdi></a>
        </p>
        <p>
          <span>© ۲۰۲۶ European Machinery</span>
          <button type="button" className="link" onClick={() => setAdminOpen(true)}>مدیریت</button>
        </p>
      </footer>

      <a className="wa" href={whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="گفتگو در واتساپ">
        <MessageCircle size={22} />
      </a>

      {selected && <MachineDialog machine={selected} onClose={() => setSelected(null)} onInquire={inquireMachine} />}
      {requestOpen && <CatalogDialog onClose={() => setRequestOpen(false)} />}
      {adminOpen && (
        <Suspense fallback={null}>
          <AdminPanel onClose={() => setAdminOpen(false)} onMachineUpdated={loadMachines} />
        </Suspense>
      )}
    </>
  );
}
