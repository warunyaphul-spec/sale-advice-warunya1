import React, { useMemo, useState } from 'react';
import { I18N } from '../data/i18n';
import { Language, Transaction } from '../types';
import { formatBaht } from '../utils/storage';

interface SummaryDashboardViewProps {
  lang: Language;
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
}

export const SummaryDashboardView: React.FC<SummaryDashboardViewProps> = ({
  lang,
  transactions,
  onAddTransaction,
  onDeleteTransaction,
}) => {
  const dict = I18N[lang];
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [txType, setTxType] = useState<'income' | 'expense'>('income');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const last7Days = useMemo(() => {
    const days: { iso: string; label: string; income: number; expense: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US', {
        day: 'numeric',
        month: 'short',
      });
      days.push({ iso, label, income: 0, expense: 0 });
    }
    transactions.forEach((tx) => {
      const bucket = days.find((d) => d.iso === tx.date);
      if (bucket) {
        if (tx.type === 'income') bucket.income += tx.amount;
        else bucket.expense += tx.amount;
      }
    });
    return days;
  }, [transactions, lang]);

  const stats = useMemo(() => {
    const minDate = last7Days[0]?.iso || '';
    const recent = transactions.filter((t) => t.date >= minDate);
    const totalIncome = recent
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const totalExpense = recent
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    const totalKg = recent.reduce((s, t) => s + (t.totalKg || 0), 0);
    return {
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
      count: recent.length,
      totalKg,
    };
  }, [transactions, last7Days]);

  const maxChartVal = useMemo(() => {
    const max = Math.max(
      1000,
      ...last7Days.flatMap((d) => [d.income, d.expense])
    );
    return max;
  }, [last7Days]);

  const filteredList = useMemo(() => {
    return transactions.filter((t) => filterType === 'all' || t.type === filterType);
  }, [transactions, filterType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!desc.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) return;
    onAddTransaction({
      type: txType,
      desc: desc.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      date,
      category: txType === 'income' ? 'chicken_sales' : 'operations',
    });
    setDesc('');
    setAmount('');
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Header Banner */}
      <section className="bg-light-secondary-container border border-brand-gold rounded-md p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-secondary-container text-balance">
            {dict.summaryTitle}
          </h1>
          <p className="text-body-md text-light-on-secondary-container">{dict.summarySubtitle}</p>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant text-label-lg font-label font-mono tabular-nums">
            <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
              scale
            </span>
            <span>{stats.totalKg.toLocaleString()} kg / 7d</span>
          </span>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm">
          <p className="text-label-sm font-label text-light-on-surface-variant">{dict.kpiIncome}</p>
          <p className="mt-1 font-headline text-headline-lg text-success tabular-nums">
            {formatBaht(stats.totalIncome)}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm">
          <p className="text-label-sm font-label text-light-on-surface-variant">{dict.kpiExpense}</p>
          <p className="mt-1 font-headline text-headline-lg text-light-primary tabular-nums">
            {formatBaht(stats.totalExpense)}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm">
          <p className="text-label-sm font-label text-light-on-surface-variant">{dict.kpiNetProfit}</p>
          <p
            className={`mt-1 font-headline text-headline-lg tabular-nums ${
              stats.netProfit >= 0 ? 'text-light-on-surface' : 'text-light-error'
            }`}
          >
            {formatBaht(stats.netProfit)}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm">
          <p className="text-label-sm font-label text-light-on-surface-variant">{dict.kpiOrdersCount}</p>
          <p className="mt-1 font-headline text-headline-lg text-light-on-surface tabular-nums">
            {stats.count}
          </p>
        </div>
      </section>

      {/* Chart + Add Transaction Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* 7-Day Bar Chart */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-light-on-surface">{dict.chartTitle}</h2>
              <div className="flex items-center gap-gutter-md text-label-sm font-label">
                <span className="inline-flex items-center gap-1.5 text-success">
                  <span className="w-3 h-3 rounded-sm bg-success inline-block" aria-hidden="true" />
                  {dict.txTypeIncome}
                </span>
                <span className="inline-flex items-center gap-1.5 text-light-primary">
                  <span className="w-3 h-3 rounded-sm bg-light-primary inline-block" aria-hidden="true" />
                  {dict.txTypeExpense}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-gutter-sm items-end h-44 pt-gutter-md border-b border-light-outline-variant pb-gutter-xs">
              {last7Days.map((day) => {
                const incPct = Math.round((day.income / maxChartVal) * 100);
                const expPct = Math.round((day.expense / maxChartVal) * 100);
                return (
                  <div key={day.iso} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-32">
                      <div
                        title={`${dict.txTypeIncome}: ${formatBaht(day.income)}`}
                        className="w-3 sm:w-4 bg-success rounded-t transition-all duration-200"
                        style={{ height: `${Math.max(day.income > 0 ? 6 : 2, incPct)}%` }}
                      />
                      <div
                        title={`${dict.txTypeExpense}: ${formatBaht(day.expense)}`}
                        className="w-3 sm:w-4 bg-light-primary rounded-t transition-all duration-200"
                        style={{ height: `${Math.max(day.expense > 0 ? 6 : 2, expPct)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-label text-light-on-surface-variant whitespace-nowrap">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Ledger Table */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">{dict.ledgerTitle}</h2>
              <div className="flex items-center gap-gutter-xs">
                {(
                  [
                    { id: 'all', label: dict.filterAll },
                    { id: 'income', label: dict.filterIncome },
                    { id: 'expense', label: dict.filterExpense },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterType(tab.id)}
                    className={`px-gutter-md py-gutter-xs rounded text-label-sm font-label whitespace-nowrap cursor-pointer transition-colors ${
                      filterType === tab.id
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredList.length === 0 ? (
              <p className="py-gutter-lg text-center text-body-md text-light-on-surface-variant">
                {dict.emptyLedger}
              </p>
            ) : (
              <div className="flex flex-col divide-y divide-light-outline-variant/60">
                {filteredList.map((tx) => (
                  <div
                    key={tx.id}
                    className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-body-md font-label text-light-on-surface truncate">{tx.desc}</p>
                      <p className="text-label-sm text-light-on-surface-variant font-mono tabular-nums">
                        {tx.date} · {tx.type === 'income' ? dict.txTypeIncome : dict.txTypeExpense}
                      </p>
                    </div>
                    <div className="flex items-center gap-gutter-sm shrink-0">
                      <span
                        className={`font-mono text-title-md tabular-nums ${
                          tx.type === 'income' ? 'text-success' : 'text-light-primary'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatBaht(tx.amount)}
                      </span>
                      <button
                        type="button"
                        aria-label="Delete entry"
                        onClick={() => onDeleteTransaction(tx.id)}
                        className="p-1.5 rounded text-light-outline hover:text-light-error hover:bg-light-error-container/40 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Add New Entry Form */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-sm flex flex-col gap-gutter-md lg:sticky lg:top-20">
          <h2 className="font-headline text-headline-md text-light-on-surface border-b border-light-outline-variant pb-gutter-sm">
            {dict.addTxTitle}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-2 gap-gutter-xs p-1 bg-light-surface-container rounded">
              <button
                type="button"
                onClick={() => setTxType('income')}
                className={`py-gutter-xs rounded text-label-lg font-label transition-colors cursor-pointer ${
                  txType === 'income'
                    ? 'bg-success text-on-success'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {dict.txTypeIncome}
              </button>
              <button
                type="button"
                onClick={() => setTxType('expense')}
                className={`py-gutter-xs rounded text-label-lg font-label transition-colors cursor-pointer ${
                  txType === 'expense'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {dict.txTypeExpense}
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.txDescLabel}
              </span>
              <input
                type="text"
                required
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="เช่น ขายส่งไก่สดตลาดไท / ค่าน้ำแข็ง"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.txAmountLabel}
              </span>
              <input
                type="number"
                min="1"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm text-body-md font-mono tabular-nums text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.txDateLabel}
              </span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-sm text-body-md font-mono text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                add_circle
              </span>
              <span>{dict.txAddBtn}</span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
};
