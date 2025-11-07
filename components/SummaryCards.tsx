import { formatCurrency } from '@/lib/format';

interface SummaryCardsProps {
  summary: {
    totalSpent: number;
    reimbursable: number;
    nonReimbursable: number;
    byCategory: Record<string, number>;
  };
  budget: {
    totalLimit: number;
    totalSpent: number;
    remaining: number;
    overallProgress: number;
  };
  cashFlow: {
    trend: number;
    series: { month: string; amount: number }[];
  };
}

const cards = [
  {
    title: 'Total Spent (Month)',
    key: 'totalSpent'
  },
  {
    title: 'Reimbursable (Month)',
    key: 'reimbursable'
  },
  {
    title: 'Non-Reimbursable',
    key: 'nonReimbursable'
  }
] as const;

export default function SummaryCards({ summary, budget, cashFlow }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.key}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-md shadow-black/20"
        >
          <h2 className="text-sm uppercase tracking-wide text-slate-400">{card.title}</h2>
          <p className="mt-4 text-3xl font-semibold text-white">
            {formatCurrency(summary[card.key])}
          </p>
        </article>
      ))}

      <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-md shadow-black/20 sm:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-sm uppercase tracking-wide text-slate-400">Budget Utilization</h2>
            <p className="mt-2 text-2xl font-semibold text-white">
              {formatCurrency(budget.totalSpent)}
              <span className="ml-2 text-sm font-medium text-slate-400">
                of {formatCurrency(budget.totalLimit)}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="rounded-full bg-success/10 px-3 py-1 text-success">
              {budget.overallProgress < 1
                ? `${Math.round((1 - budget.overallProgress) * 100)}% remaining`
                : 'Budget exceeded'}
            </span>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
              {cashFlow.series.length} months tracked
            </span>
          </div>
        </div>
        <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full rounded-full ${budget.overallProgress >= 1 ? 'bg-danger' : 'bg-primary-500'}`}
            style={{ width: `${Math.min(budget.overallProgress * 100, 100)}%` }}
          />
        </div>
      </article>
    </div>
  );
}
