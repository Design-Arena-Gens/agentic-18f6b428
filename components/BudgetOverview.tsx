import { formatCurrency } from '@/lib/format';

interface BudgetOverviewProps {
  budget: {
    totalLimit: number;
    totalSpent: number;
    remaining: number;
    overallProgress: number;
    categoryUsage: {
      category: string;
      limit: number;
      spent: number;
      remaining: number;
      progress: number;
    }[];
  };
}

export default function BudgetOverview({ budget }: BudgetOverviewProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm shadow-black/20">
      <header className="flex items-center justify-between text-sm">
        <h2 className="text-base font-semibold text-white">Budget Overview</h2>
        <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs text-primary-300">
          {formatCurrency(budget.remaining)} remaining
        </span>
      </header>
      <div className="mt-6 space-y-4 text-sm">
        {budget.categoryUsage.map((item) => (
          <div key={item.category}>
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
              <span>{item.category}</span>
              <span>
                {formatCurrency(item.spent)} / {formatCurrency(item.limit)}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`${item.progress >= 1 ? 'bg-danger' : 'bg-primary-500'} h-full rounded-full`}
                style={{ width: `${Math.min(item.progress * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
