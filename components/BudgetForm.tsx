'use client';

import { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import type { BudgetConfig, ExpenseCategory } from '@/types/expense';
import { formatCurrency } from '@/lib/format';

interface BudgetFormProps {
  open: boolean;
  initialValue: BudgetConfig;
  onClose: () => void;
  onSubmit: (budget: BudgetConfig) => void;
}

const categories: ExpenseCategory[] = [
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

export default function BudgetForm({ open, initialValue, onClose, onSubmit }: BudgetFormProps) {
  const [monthlyLimit, setMonthlyLimit] = useState(initialValue.monthlyLimit);
  const [categoryLimits, setCategoryLimits] = useState(initialValue.categoryLimits);

  const handleSave = () => {
    onSubmit({ monthlyLimit, categoryLimits });
  };

  return (
    <Transition show={open} appear as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-6">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 p-6 text-slate-200 shadow-xl shadow-black/30">
                <Dialog.Title className="text-xl font-semibold text-white">Adjust Budget</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-slate-400">
                  Tune your overall and category budgets. These values drive the utilization dashboards.
                </Dialog.Description>

                <div className="mt-6 space-y-6 text-sm">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Monthly Limit</span>
                    <input
                      type="number"
                      min={0}
                      value={monthlyLimit}
                      onChange={(event) => setMonthlyLimit(Number(event.target.value))}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    />
                    <span className="text-xs text-slate-500">Current: {formatCurrency(monthlyLimit)}</span>
                  </label>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {categories.map((category) => (
                      <label key={category} className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-wide text-slate-400">{category}</span>
                        <input
                          type="number"
                          min={0}
                          value={categoryLimits[category]}
                          onChange={(event) =>
                            setCategoryLimits((prev) => ({
                              ...prev,
                              [category]: Number(event.target.value)
                            }))
                          }
                          className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex justify-end gap-3 text-sm">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-slate-700 px-4 py-2 text-slate-300 hover:border-primary-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="rounded-lg bg-primary-500 px-4 py-2 font-medium text-white hover:bg-primary-400"
                  >
                    Save Budget
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
