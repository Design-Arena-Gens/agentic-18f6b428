'use client';

import { formatCurrency, formatDate } from '@/lib/format';
import type { ExpenseEntry } from '@/types/expense';
import ReimbursableBadge from '@/components/ReimbursableBadge';

interface ExpenseTableProps {
  expenses: ExpenseEntry[];
  onEdit: (expense: ExpenseEntry) => void;
  onDelete: (id: string) => void;
  onDuplicate: (expense: ExpenseEntry) => void;
}

export default function ExpenseTable({ expenses, onEdit, onDelete, onDuplicate }: ExpenseTableProps) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center text-sm text-slate-500">
        No expenses match your filters. Adjust filters or add a new expense to get started.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-sm shadow-black/20">
      <table className="min-w-full divide-y divide-slate-800 text-sm">
        <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
          <tr>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-left">Description</th>
            <th className="px-4 py-3 text-left">Category</th>
            <th className="px-4 py-3 text-left">Payment</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3 text-left">Tags</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 text-slate-300">
          {expenses.map((expense) => (
            <tr key={expense.id} className="hover:bg-slate-900/80">
              <td className="px-4 py-3 align-top text-slate-400">{formatDate(expense.date)}</td>
              <td className="px-4 py-3 align-top">
                <div className="font-medium text-white">{expense.description}</div>
                {expense.notes && <p className="mt-1 text-xs text-slate-500">{expense.notes}</p>}
              </td>
              <td className="px-4 py-3 align-top">
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
                  {expense.category}
                </span>
              </td>
              <td className="px-4 py-3 align-top text-slate-400">
                <div>{expense.paymentMethod}</div>
                <ReimbursableBadge reimbursable={expense.reimbursable} />
              </td>
              <td className="px-4 py-3 align-top text-right font-semibold text-white">
                {formatCurrency(expense.amount)}
              </td>
              <td className="px-4 py-3 align-top">
                <div className="flex flex-wrap gap-1">
                  {expense.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">
                      #{tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-3 align-top text-right text-xs">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(expense)}
                    className="rounded-md border border-slate-700 px-3 py-1 text-slate-300 hover:border-primary-400 hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicate(expense)}
                    className="rounded-md border border-slate-700 px-3 py-1 text-slate-300 hover:border-primary-400 hover:text-white"
                  >
                    Clone
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(expense.id)}
                    className="rounded-md border border-danger/40 px-3 py-1 text-danger hover:bg-danger/10"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
