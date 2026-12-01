import React from 'react';
import { User, X, Calendar, ShoppingCart, TrendingUp, MapPin } from 'lucide-react';
import { fmt, monthLabel, round2, Lang } from './types';

interface OpProduct { key: string; code: string; color: string; qty: number; }
interface ClientOp { id: string; date: string; month: string; wilaya: string; montant: number; notes: string; totalQty: number; products: OpProduct[]; }
interface ClientMonth { month: string; ops: number; qty: number; revenue: number; }
interface ClientDetail { name: string; ops: ClientOp[]; monthly: ClientMonth[]; totals: { ops: number; qty: number; revenue: number }; lastWilaya: string; }
interface Props { isAr: boolean; lang: Lang; detail: ClientDetail | null; onClose: () => void; }

export function ClientDetailPanel({ isAr, lang, detail, onClose }: Props) {
  if (!detail) return null;
  const maxRev = Math.max(...detail.monthly.map(m => m.revenue), 1);

  return (
    <section className="bg-white rounded-2xl border border-indigo-200 shadow-md overflow-hidden">
      <div className="px-5 py-4 bg-gradient-to-l from-indigo-600 to-violet-600 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><User className="w-5 h-5" /></div>
          <div>
            <h3 className="text-base font-black flex items-center gap-2">
              {detail.name}
              {detail.lastWilaya && <span className="text-[11px] font-bold bg-white/20 px-2 py-0.5 rounded-lg flex items-center gap-1"><MapPin className="w-3 h-3" /> {detail.lastWilaya}</span>}
            </h3>
            <p className="text-[11px] text-indigo-100">{isAr ? 'إحصائيات خاصة بالزبون — كل عملياته' : 'Statistiques détaillées du client'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-lg flex items-center gap-1"><ShoppingCart className="w-3.5 h-3.5" /> {detail.totals.ops} {isAr ? 'عملية' : 'op.'}</span>
          <span className="text-[11px] font-bold bg-white/15 px-2.5 py-1 rounded-lg flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> {fmt(detail.totals.qty)} م</span>
          <span className="text-[11px] font-black bg-white/20 px-2.5 py-1 rounded-lg">{round2(detail.totals.revenue).toFixed(2)} دج</span>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/30 flex items-center justify-center transition" title={isAr ? 'إغلاق' : 'Fermer'}><X className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
        <div className="lg:col-span-2 p-5 border-b lg:border-b-0 lg:border-e border-slate-100">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-3">{isAr ? 'الملخص الشهري' : 'Résumé mensuel'}</h4>
          <div className="space-y-2.5">
            {detail.monthly.length === 0 && <p className="text-sm text-slate-400">{isAr ? 'لا توجد عمليات' : 'Aucune opération'}</p>}
            {detail.monthly.map(m => {
              const w = Math.round((m.revenue / maxRev) * 100);
              return (
                <div key={m.month} className="rounded-xl border border-slate-100 p-3 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-indigo-500" /> {monthLabel(m.month, lang)}</span>
                    <span className="text-xs font-black text-emerald-600">{round2(m.revenue).toFixed(2)} دج</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden mb-1.5"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${w}%` }} /></div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium"><span>{m.ops} {isAr ? 'عملية' : 'op.'}</span><span>{fmt(m.qty)} م</span></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3 p-5">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-3">{isAr ? 'سجل العمليات (الأحدث أولاً)' : 'Historique des opérations'}</h4>
          <div className="overflow-x-auto max-h-96 overflow-y-auto rounded-xl border border-slate-100">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 z-10">
                <tr className="text-slate-600 text-[11px] font-bold uppercase">
                  <th className="px-3 py-2.5 text-start">{isAr ? 'التاريخ' : 'Date'}</th>
                  <th className="px-3 py-2.5 text-start">{isAr ? 'المنتجات' : 'Produits'}</th>
                  <th className="px-3 py-2.5 text-end">{isAr ? 'الكمية (م)' : 'Qté (m)'}</th>
                  <th className="px-3 py-2.5 text-end">{isAr ? 'المبلغ (دج)' : 'Montant (DA)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {detail.ops.map(o => (
                  <tr key={o.id} className="hover:bg-slate-50/70">
                    <td className="px-3 py-2.5 whitespace-nowrap text-xs font-semibold text-slate-700">{o.date}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">{o.products.map(p => (<span key={p.key} className="text-[10px] font-bold px-1.5 py-0.5 rounded-md text-white" style={{ backgroundColor: p.color }}>{p.code} · {fmt(p.qty)}م</span>))}</div>
                      {o.notes && <div className="text-[10px] text-slate-400 mt-0.5">{o.notes}</div>}
                    </td>
                    <td className="px-3 py-2.5 text-end text-xs font-semibold text-slate-700">{fmt(o.totalQty)}</td>
                    <td className="px-3 py-2.5 text-end text-xs font-bold text-emerald-600">{round2(o.montant).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
