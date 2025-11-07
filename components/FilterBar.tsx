'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ExpenseEntry, ExpenseFilters } from '@/types/expense';

interface FilterBarProps {
  filters: ExpenseFilters;
  onChange: (filters: ExpenseFilters) => void;
  expenses: ExpenseEntry[];
}

const categories: ExpenseFilters['category'][] = [
  'All',
  'Housing',
  'Utilities',
  'Transportation',
  'Food',
  'Healthcare',
  'Personal',
  'Entertainment',
  'Education',
  'Savings',
  'Other'
];

const paymentMethods: ExpenseFilters['paymentMethod'][] = [
  'All',
  'Cash',
  'Debit Card',
  'Credit Card',
  'Bank Transfer',
  'Digital Wallet'
];

export default function FilterBar({ filters, onChange, expenses }: FilterBarProps) {
  const [internalFilters, setInternalFilters] = useState(filters);

  useEffect(() => {
    setInternalFilters(filters);
  }, [filters]);

  const tagOptions = useMemo(() => {
    const tags = new Set<string>();
    expenses.forEach((expense) => expense.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, [expenses]);

  const handleChange = (key: keyof ExpenseFilters, value: unknown) => {
    const updated = { ...internalFilters, [key]: value };
    setInternalFilters(updated);
    onChange(updated);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300 shadow-sm shadow-black/10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Category</span>
          <select
            value={internalFilters.category}
            onChange={(event) => handleChange('category', event.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Payment Method</span>
          <select
            value={internalFilters.paymentMethod}
            onChange={(event) => handleChange('paymentMethod', event.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
          >
            {paymentMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Reimbursable</span>
          <select
            value={internalFilters.reimbursable}
            onChange={(event) => handleChange('reimbursable', event.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
          >
            <option value="all">All</option>
            <option value="reimbursable">Only reimbursable</option>
            <option value="non-reimbursable">Non reimbursable</option>
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Search</span>
          <input
            type="text"
            placeholder="Description or tag"
            value={internalFilters.search}
            onChange={(event) => handleChange('search', event.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">From</span>
          <input
            type="date"
            value={internalFilters.dateRange.from ?? ''}
            onChange={(event) => handleChange('dateRange', { ...internalFilters.dateRange, from: event.target.value })}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">To</span>
          <input
            type="date"
            value={internalFilters.dateRange.to ?? ''}
            onChange={(event) => handleChange('dateRange', { ...internalFilters.dateRange, to: event.target.value })}
            className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
          />
        </label>

        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-wide text-slate-400">Quick Tags</span>
          <div className="flex flex-wrap gap-2">
            {tagOptions.length === 0 && (
              <span className="text-xs text-slate-500">No tags yet</span>
            )}
            {tagOptions.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleChange('search', tag)}
                className="rounded-full border border-slate-800 px-3 py-1 text-xs text-slate-300 hover:border-primary-400 hover:text-white"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
