import React from 'react';
import { Users, TrendingUp, ShoppingCart, Calendar } from 'lucide-react';
import { fmt, monthLabel, round2, Lang } from './types';

interface ClientStat { name: string; ops: number; qty: number; revenue: number; lastDate: string; lastMonth: string; wilaya: string; }
interface ClientTotals { ops: number; qty: number; revenue: number; }
interface Props { isAr: boolean; lang: Lang; loading: boolean; stats: ClientStat[]; totals: ClientTotals; selectedClient?: string | null; onSelectClient?: (name: string) => void; }

export function ClientStatsTable({ isAr, lang, loading, stats, totals, selectedClient, onSelectClient }: Props) {
  const medal = (i: number) => {
    if (i === 0) return 'bg-amber-100 text-amber-700 border-amber-200';
    if (i === 1) return 'bg-slate-200 text-slate-700 border-slate-300';
    if (i === 2) return 'bg-orange-100 text-orange-700 border-orange-200';
    return 'bg-slate-50 text-slate-500 border-slate-200';
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center"><Users className="w-5 h-5" /></div>
          <div>
            <h3 className="text-sm font-black text-slate-900">{isAr ? 'إحصائيات الزبائن' : 'Statistiques par Client'}</h3>
            <p className="text-[11px] text-slate-500 font-medium">{isAr ? `${stats.length} زبون — مرتبون حسب المداخيل` : `${stats.length} clients — triés par revenus`}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold">
          <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center gap-1"><ShoppingCart className="w-3.5 h-3.5" /> {totals.ops} {isAr ? 'عملية' : 'opérations'}</span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> {fmt(totals.qty)} م</span>
          <span className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">{round2(totals.revenue).toFixed(2)} دج</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-600 text-[11px] font-bold uppercase tracking-wide">
              <th className="px-4 py-3 text-start w-10">#</th>
              <th className="px-4 py-3 text-start">{isAr ? 'الزبون' : 'Client'}</th>
              <th className="px-4 py-3 text-center">{isAr ? 'العمليات' : 'Opérations'}</th>
              <th className="px-4 py-3 text-end">{isAr ? 'الكمية (م)' : 'Quantité (m)'}</th>
              <th className="px-4 py-3 text-end">{isAr ? 'المداخيل (دج)' : 'Revenus (DA)'}</th>
              <th className="px-4 py-3 text-center">{isAr ? 'آخر عملية' : 'Dernière op.'}</th>
              <th className="px-4 py-3 text-center">{isAr ? 'الحصة %' : 'Part %'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && stats.length === 0 && (<tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">{isAr ? 'جار التحميل…' : 'Chargement…'}</td></tr>)}
            {!loading && stats.length === 0 && (<tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400 text-sm">{isAr ? 'لا توجد عمليات بيع لهذه الفترة' : 'Aucune vente sur cette période'}</td></tr>)}
            {stats.map((c, i) => {
              const share = totals.revenue > 0 ? Math.round((c.revenue / totals.revenue) * 100) : 0;
              const active = selectedClient === c.name;
              return (
                <tr
                  key={c.name}
                  onClick={() => onSelectClient?.(c.name)}
                  className={`transition cursor-pointer ${active ? 'bg-indigo-50/70 ring-2 ring-inset ring-indigo-300' : 'hover:bg-slate-50/70'}`}
                  title={isAr ? 'اضغط لعرض إحصائيات الزبون' : 'Voir les stats du client'}
                >
                  <td className="px-4 py-3"><span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-black border ${medal(i)}`}>{i + 1}</span></td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-800 flex items-center gap-1.5">
                      {c.name}
                      {active && <span className="text-[10px] font-black text-indigo-600 bg-indigo-100 px-1.5 py-0.5 rounded-md">{isAr ? 'مُحدد' : 'Sélectionné'}</span>}
                    </div>
                    {c.wilaya && <div className="text-[11px] text-slate-400">{c.wilaya}</div>}
                  </td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold"><ShoppingCart className="w-3 h-3" /> {c.ops}</span></td>
                  <td className="px-4 py-3 text-end font-semibold text-slate-700">{fmt(c.qty)}</td>
                  <td className="px-4 py-3 text-end font-bold text-emerald-600">{round2(c.revenue).toFixed(2)}</td>
                  <td className="px-4 py-3 text-center"><span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-medium"><Calendar className="w-3 h-3" /> {c.lastMonth ? monthLabel(c.lastMonth, lang) : '—'}</span></td>
                  <td className="px-4 py-3 text-center"><div className="flex items-center justify-center gap-1.5"><div className="w-14 h-1.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" style={{ width: `${share}%` }} /></div><span className="text-[11px] font-bold text-slate-600">{share}%</span></div></td>
                </tr>
              );
            })}
          </tbody>
          {stats.length > 0 && (<tfoot><tr className="bg-slate-900 text-white text-xs font-bold"><td className="px-4 py-3" colSpan={2}>{isAr ? 'الإجمالي' : 'Total Global'}</td><td className="px-4 py-3 text-center">{totals.ops}</td><td className="px-4 py-3 text-end">{fmt(totals.qty)} م</td><td className="px-4 py-3 text-end">{round2(totals.revenue).toFixed(2)} دج</td><td className="px-4 py-3" colSpan={2} /></tr></tfoot>)}
        </table>
      </div>
    </section>
  );
}
