'use client';

import { computeTrendColor, formatCurrency } from '@/lib/format';

interface CashFlowChartProps {
  data: {
    trend: number;
    series: { month: string; amount: number }[];
  };
}

const monthLabel = (input: string) => {
  const [year, month] = input.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString('en-US', { month: 'short' });
};

export default function CashFlowChart({ data }: CashFlowChartProps) {
  const maxAmount = Math.max(...data.series.map((point) => point.amount), 1);
  const points = data.series.map((point, index) => {
    const x = (index / Math.max(data.series.length - 1, 1)) * 100;
    const y = 100 - (point.amount / maxAmount) * 100;
    return `${x},${y}`;
  });

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm shadow-black/20">
      <header className="flex items-center justify-between text-sm">
        <h2 className="text-base font-semibold text-white">Cash Flow Trend</h2>
        <span className={`text-xs ${computeTrendColor(data.trend)}`}>
          {data.trend === 0 ? 'Flat change' : `${data.trend > 0 ? '+' : ''}${formatCurrency(data.trend)} vs last month`}
        </span>
      </header>
      <div className="mt-6 h-48">
        {data.series.length === 0 ? (
          <p className="text-sm text-slate-500">Add expenses to visualize monthly cash flow.</p>
        ) : (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.05)" />
              </linearGradient>
            </defs>
            <polyline
              fill="url(#gradient)"
              stroke="rgba(59, 130, 246, 0.6)"
              strokeWidth="1"
              points={`0,100 ${points.join(' ')} 100,100`}
            />
            <polyline
              fill="none"
              stroke="rgba(59, 130, 246, 0.9)"
              strokeWidth="1.5"
              points={points.join(' ')}
            />
          </svg>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
        {data.series.map((point) => (
          <span key={point.month} className="rounded-full bg-slate-800 px-3 py-1">
            {monthLabel(point.month)} · {formatCurrency(point.amount)}
          </span>
        ))}
      </div>
    </div>
  );
}
