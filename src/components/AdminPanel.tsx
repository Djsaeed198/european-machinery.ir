import React, { useEffect, useState } from 'react';
import { Edit3, LogOut, MessageCircle, Phone, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import { api, ApiError, errorText } from '../api';
import { CATEGORIES } from '../categories';
import { whatsappNumber } from '../phone';
import { CONDITIONS, COUNTRIES, INQUIRY_STATUSES, type InquiryItem, type MachineItem } from '../types';
import { useDialog } from '../useDialog';

interface AdminPanelProps {
  onClose: () => void;
  onMachineUpdated: () => void;
}

type MachineForm = Omit<MachineItem, 'id'>;

const EMPTY_FORM: MachineForm = {
  title: '',
  model: '',
  category: CATEGORIES[0].value,
  condition: CONDITIONS[2],
  country: COUNTRIES[0],
  city: '',
  year: new Date().getFullYear(),
  price: 'استعلام قیمت (تحویل CFR)',
  image: '',
  specs: {},
  description: '',
  deliveryTerms: 'CFR بنادر ایران همراه با گواهی مبدأ و پکینگ لیست',
  featured: false,
};

const formatDate = (iso: string) => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleString('fa-IR', { dateStyle: 'medium', timeStyle: 'short' });
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose, onMachineUpdated }) => {
  const [auth, setAuth] = useState<'checking' | 'out' | 'in'>('checking');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'inquiries' | 'machines' | 'form'>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [machines, setMachines] = useState<MachineItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState<MachineForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newSpecKey, setNewSpecKey] = useState('');
  const [newSpecVal, setNewSpecVal] = useState('');

  useDialog(true, onClose);

  const setField = <K extends keyof MachineForm>(key: K, value: MachineForm[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  /** Runs one action: shows its error, and returns to the login form when the session has ended. */
  const run = async (action: () => Promise<void>, done = '') => {
    setLoading(true);
    setError('');
    setMsg('');
    try {
      await action();
      setMsg(done);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setAuth('out');
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    const [inq, mach] = await Promise.all([
      api<{ inquiries: InquiryItem[] }>('/inquiries'),
      api<{ machines: MachineItem[] }>('/machines'),
    ]);
    setInquiries(inq.inquiries);
    setMachines(mach.machines);
  };

  useEffect(() => {
    run(async () => {
      const { authenticated } = await api<{ authenticated: boolean }>('/admin/session');
      setAuth(authenticated ? 'in' : 'out');
      if (authenticated) await loadData();
    });
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api('/admin/login', 'POST', { password });
      setPassword('');
      setAuth('in');
      await loadData();
    });
  };

  const handleLogout = () =>
    run(async () => {
      await api('/admin/logout', 'POST');
      setInquiries([]);
      setAuth('out');
    });

  const handleUpdateStatus = (id: string, status: InquiryItem['status']) =>
    run(async () => {
      await api(`/inquiries/${id}/status`, 'PUT', { status });
      setInquiries(prev => prev.map(i => (i.id === id ? { ...i, status } : i)));
    }, 'وضعیت استعلام به‌روز شد.');

  const handleDeleteInquiry = (id: string) => {
    if (!window.confirm('آیا از حذف این استعلام اطمینان دارید؟')) return;
    run(async () => {
      await api(`/inquiries/${id}`, 'DELETE');
      setInquiries(prev => prev.filter(i => i.id !== id));
    }, 'استعلام حذف شد.');
  };

  const handleDeleteMachine = (id: string) => {
    if (!window.confirm('آیا از حذف این دستگاه از کاتالوگ اطمینان دارید؟')) return;
    run(async () => {
      await api(`/machines/${id}`, 'DELETE');
      setMachines(prev => prev.filter(m => m.id !== id));
      if (editingId === id) openForm(null);
      onMachineUpdated();
    }, 'دستگاه حذف شد.');
  };

  const openForm = (machine: MachineItem | null) => {
    if (machine) {
      const { id, ...fields } = machine;
      setEditingId(id);
      setForm(fields);
      setActiveTab('form');
    } else {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    setNewSpecKey('');
    setNewSpecVal('');
  };

  const handleAddSpec = () => {
    const key = newSpecKey.trim();
    const value = newSpecVal.trim();
    if (!key || !value) return;
    setField('specs', { ...form.specs, [key]: value });
    setNewSpecKey('');
    setNewSpecVal('');
  };

  const handleRemoveSpec = (key: string) => {
    const { [key]: _removed, ...rest } = form.specs;
    setField('specs', rest);
  };

  const handleSaveMachine = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      await api(editingId ? `/machines/${editingId}` : '/machines', editingId ? 'PUT' : 'POST', form);
      openForm(null);
      setActiveTab('machines');
      await loadData();
      onMachineUpdated();
    }, editingId ? 'تغییرات دستگاه ذخیره شد.' : 'دستگاه جدید به کاتالوگ اضافه شد.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto" role="dialog" aria-modal="true" aria-label="پنل مدیریت">
      <div 
        className="glass-panel w-full max-w-5xl rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl relative my-6 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Admin Header */}
        <div className="p-5 border-b border-white/10 bg-slate-900/95 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md">
              مدیریت
            </span>
            <div>
              <h2 className="text-base font-bold text-white">
                پنل مدیریت آسان European Machinery
              </h2>
              <span className="text-xs text-slate-400">
                مدیریت استعلام‌های مشتریان، افزودن و ویرایش ماشین‌آلات کاتالوگ
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {auth === 'in' && (
              <>
                <button
                  onClick={() => run(loadData)}
                  className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
                  title="تازه‌سازی داده‌ها"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
                  title="خروج از پنل"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              aria-label="بستن"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="mx-6 mt-4 p-3 bg-red-950/80 border border-red-500/40 rounded-xl text-xs text-red-300">
            {error}
          </div>
        )}

        {auth === 'checking' && !error && <p className="p-10 text-center text-xs text-slate-400">در حال بررسی...</p>}

        {auth === 'out' && (
          <form onSubmit={handleLogin} className="p-6 sm:p-10 w-full max-w-sm mx-auto space-y-4">
            <label className="block text-xs font-semibold text-slate-300">
              رمز عبور مدیریت
              <input
                type="password"
                required
                autoFocus
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-xl"
            >
              {loading ? 'در حال ورود...' : 'ورود'}
            </button>
          </form>
        )}

        {auth === 'in' && (
        <>
        {/* Tab Buttons */}
        <div className="flex items-center gap-2 px-6 pt-4 overflow-x-auto shrink-0 whitespace-nowrap border-b border-white/10 bg-slate-900/60">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'inquiries'
                ? 'border-amber-400 text-amber-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span>استعلام‌ها و پیام‌های دریافتی</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-[10px] tabular-nums">
              {inquiries.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('machines')}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'machines'
                ? 'border-amber-400 text-amber-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span>مدیریت ماشین‌آلات کاتالوگ</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-700 text-[10px] tabular-nums">
              {machines.length}
            </span>
          </button>

          <button
            onClick={() => {
              openForm(null);
              setActiveTab('form');
            }}
            className={`px-4 py-2.5 text-xs font-bold rounded-t-xl transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'form'
                ? 'border-amber-400 text-amber-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingId ? 'ویرایش دستگاه' : 'افزودن دستگاه جدید'}</span>
          </button>
        </div>

        {/* Success Msg Banner */}
        {msg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-300">
            {msg}
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {/* TAB 1: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  هیچ استعلام جدیدی ثبت نشده است.
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-xl bg-slate-900/80 border border-white/5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm text-white">{inq.name}</strong>
                          {inq.company && (
                            <span className="text-xs text-slate-400">({inq.company})</span>
                          )}
                          <span className="text-[11px] text-slate-500 font-mono">
                            {formatDate(inq.createdAt)}
                          </span>
                        </div>

                        {/* Status Dropdown */}
                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleUpdateStatus(inq.id, e.target.value as InquiryItem['status'])
                            }
                            className={`text-xs px-2.5 py-1 rounded-lg font-bold border ${
                              inq.status === 'جدید'
                                ? 'bg-amber-950 text-amber-300 border-amber-600'
                                : inq.status === 'در حال بررسی در اتریش'
                                ? 'bg-blue-950 text-blue-300 border-blue-600'
                                : inq.status === 'استعلام قیمت ارسال شد'
                                ? 'bg-purple-950 text-purple-300 border-purple-600'
                                : 'bg-emerald-950 text-emerald-300 border-emerald-600'
                            }`}
                          >
                            {INQUIRY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>

                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                            title="حذف پیام"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Detail row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-slate-400">تلفن تماس: </span>
                          <a
                            href={`tel:${inq.phone}`}
                            className="text-amber-400 font-mono font-bold hover:underline ltr-num"
                          >
                            {inq.phone}
                          </a>
                        </div>
                        {inq.whatsapp && (
                          <div>
                            <span className="text-slate-400">واتساپ: </span>
                            <span className="font-mono text-slate-300 ltr-num">{inq.whatsapp}</span>
                          </div>
                        )}
                        {inq.budget && (
                          <div>
                            <span className="text-slate-400">بودجه: </span>
                            <span className="text-slate-200">{inq.budget}</span>
                          </div>
                        )}
                        {inq.wantsCatalog && (
                          <div className="text-emerald-400">کاتالوگ و لیست قیمت هم می‌خواهد</div>
                        )}
                        {inq.email && (
                          <div>
                            <span className="text-slate-400">ایمیل: </span>
                            <span className="font-mono text-slate-300 ltr-num">{inq.email}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-slate-400">نوع خدمت: </span>
                          <span className="text-slate-200">{inq.serviceType}</span>
                        </div>
                        {inq.machineTitle && (
                          <div>
                            <span className="text-slate-400">دستگاه درخواستی: </span>
                            <span className="text-amber-400 font-semibold">{inq.machineTitle}</span>
                          </div>
                        )}
                      </div>

                      {/* Message Body */}
                      <div className="bg-slate-950/60 p-3 rounded-lg text-xs text-slate-300 leading-relaxed border border-white/5">
                        {inq.message}
                      </div>

                      {/* Direct Call / WhatsApp buttons */}
                      <div className="flex items-center gap-3 pt-1">
                        <a
                          href={`tel:${inq.phone}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg bg-amber-500 text-slate-950"
                        >
                          <Phone className="w-3 h-3" />
                          <span>تماس تلفنی</span>
                        </a>
                        <a
                          href={`https://wa.me/${whatsappNumber(inq.whatsapp || inq.phone)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg bg-emerald-600 text-white"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>ارسال پیام واتس‌اپ</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MACHINES LIST */}
          {activeTab === 'machines' && (
            <div className="space-y-3">
              {machines.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={m.image}
                      alt={m.title}
                      className="w-16 h-12 object-cover rounded-lg bg-slate-950 shrink-0"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">{m.title}</h4>
                      <div className="text-xs text-amber-400 font-mono ltr-num">{m.model}</div>
                      <div className="text-[11px] text-slate-400">
                        {m.category} · {m.country} ({m.city}) · مدل {m.year}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openForm(m)}
                      className="p-2 text-slate-400 hover:text-amber-400 bg-slate-800 rounded-lg transition-colors"
                      title="ویرایش"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteMachine(m.id)}
                      className="p-2 text-slate-400 hover:text-red-400 bg-slate-800 rounded-lg transition-colors"
                      title="حذف از کاتالوگ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: ADD NEW MACHINE */}
          {activeTab === 'form' && (
            <form onSubmit={handleSaveMachine} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    عنوان دستگاه (فارسی) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setField('title', e.target.value)}
                    placeholder="مثلاً: دستگاه فرز ۵ محور سی‌ان‌سی پرسرعت"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    برند و مدل فنی (انگلیسی) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.model}
                    onChange={(e) => setField('model', e.target.value)}
                    placeholder="DMG MORI DMU 50"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    دسته‌بندی
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {!CATEGORIES.some(c => c.value === form.category) && <option>{form.category}</option>}
                    {CATEGORIES.map(c => <option key={c.value}>{c.value}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    کشور سازنده / مبدأ
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => setField('country', e.target.value as MachineForm['country'])}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    وضعیت فنی
                  </label>
                  <select
                    value={form.condition}
                    onChange={(e) => setField('condition', e.target.value as MachineForm['condition'])}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {CONDITIONS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    شهر مبدأ در اروپا
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setField('city', e.target.value)}
                    placeholder="وین / مونیخ / زوریخ"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    سال ساخت
                  </label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setField('year', Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    قیمت یا شرایط تحویل
                  </label>
                  <input
                    type="text"
                    value={form.price}
                    onChange={(e) => setField('price', e.target.value)}
                    placeholder="استعلام قیمت (تحویل CFR)"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  آدرس تصویر دستگاه (URL)
                </label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setField('image', e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none font-mono text-left"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  توضیحات و گزارش کارشناسی در اروپا
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  placeholder="وضعیت سلامت مکانیکی، الکتریکی، دقت هندسی و مدارک..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none"
                ></textarea>
              </div>

              {/* Add Custom Specs */}
              <div className="p-3 bg-slate-900/60 rounded-xl border border-white/5 space-y-2">
                <label className="block text-xs font-semibold text-amber-400">
                  مشخصات فنی دستگاه:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSpecKey}
                    onChange={(e) => setNewSpecKey(e.target.value)}
                    placeholder="نام ویژگی (مثلاً: کورس حرکتی)"
                    className="w-1/2 bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={newSpecVal}
                    onChange={(e) => setNewSpecVal(e.target.value)}
                    placeholder="مقدار (مثلاً: X: 600mm)"
                    className="w-1/2 bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white font-mono text-left"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={handleAddSpec}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white rounded-lg whitespace-nowrap"
                  >
                    افزودن ویژگی
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {Object.entries(form.specs).map(([k, v]) => (
                    <span
                      key={k}
                      className="text-[11px] px-2.5 py-1 bg-slate-800 rounded-md text-slate-200 border border-white/5"
                    >
                      {k}: <strong className="text-amber-400 font-mono">{v}</strong>
                      <button
                        type="button"
                        aria-label={`حذف ${k}`}
                        onClick={() => handleRemoveSpec(k)}
                        className="mr-2 text-slate-400 hover:text-red-400"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 rounded-xl shadow-md shadow-amber-500/20"
              >
                {editingId ? 'ذخیره تغییرات' : 'ثبت و انتشار دستگاه در کاتالوگ سایت'}
              </button>
            </form>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  );
};
