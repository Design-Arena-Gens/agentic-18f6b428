'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { z } from 'zod';
import type { ExpenseEntry, ExpenseCategory, PaymentMethod } from '@/types/expense';
import TagInput from '@/components/TagInput';

interface ExpenseFormProps {
  open: boolean;
  initialValue: ExpenseEntry | null;
  onClose: () => void;
  onSubmit: (expense: ExpenseEntry) => void;
}

const categories = [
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
 ] as const satisfies readonly ExpenseCategory[];

const paymentMethods = [
  'Cash',
  'Debit Card',
  'Credit Card',
  'Bank Transfer',
  'Digital Wallet'
 ] as const satisfies readonly PaymentMethod[];

const expenseSchema = z.object({
  id: z.string().optional(),
  description: z.string().min(3, 'Enter at least 3 characters'),
  amount: z.number().positive('Amount must be positive'),
  category: z.enum(categories),
  paymentMethod: z.enum(paymentMethods),
  date: z.string(),
  notes: z.string().optional().nullable(),
  tags: z.array(z.string()),
  reimbursable: z.boolean()
});

type FormState = {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  paymentMethod: PaymentMethod;
  date: string;
  notes: string;
  tags: string[];
  reimbursable: boolean;
};

export default function ExpenseForm({ open, initialValue, onClose, onSubmit }: ExpenseFormProps) {
  const [formState, setFormState] = useState<FormState>({
    id: '',
    description: '',
    amount: 0,
    category: categories[0],
    paymentMethod: paymentMethods[2],
    date: new Date().toISOString().slice(0, 10),
    notes: '',
    tags: [] as string[],
    reimbursable: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialValue) {
      setFormState({
        id: initialValue.id,
        description: initialValue.description,
        amount: initialValue.amount,
        category: initialValue.category,
        paymentMethod: initialValue.paymentMethod,
        date: initialValue.date.slice(0, 10),
        notes: initialValue.notes ?? '',
        tags: initialValue.tags,
        reimbursable: initialValue.reimbursable
      });
    } else {
      setFormState({
        id: '',
        description: '',
        amount: 0,
        category: categories[0],
        paymentMethod: paymentMethods[2],
        date: new Date().toISOString().slice(0, 10),
        notes: '',
        tags: [],
        reimbursable: false
      });
    }
    setErrors({});
  }, [initialValue, open]);

  const title = useMemo(() => (initialValue ? 'Edit Expense' : 'New Expense'), [initialValue]);

  const handleSubmit = () => {
    const parsed = expenseSchema.safeParse({
      ...formState,
      amount: Number(formState.amount)
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0]?.toString() ?? 'form';
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      return;
    }

    const result = parsed.data;

    const expense: ExpenseEntry = {
      id: result.id && result.id.length > 0 ? result.id : crypto.randomUUID(),
      description: result.description,
      amount: Number(result.amount),
      category: result.category,
      paymentMethod: result.paymentMethod,
      date: new Date(result.date).toISOString(),
      notes: result.notes ?? undefined,
      tags: result.tags,
      reimbursable: result.reimbursable
    };

    onSubmit(expense);
  };

  return (
    <Transition appear show={open} as={Fragment}>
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
              <Dialog.Panel className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 p-6 text-slate-200 shadow-xl shadow-black/30">
                <Dialog.Title className="text-xl font-semibold text-white">{title}</Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-slate-400">
                  Capture spending details, categorize costs, and mark reimbursable transactions.
                </Dialog.Description>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Description</span>
                    <input
                      type="text"
                      value={formState.description}
                      onChange={(event) => setFormState((prev) => ({ ...prev, description: event.target.value }))}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    />
                    {errors.description && <span className="text-xs text-danger">{errors.description}</span>}
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Amount</span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={formState.amount}
                      onChange={(event) => setFormState((prev) => ({ ...prev, amount: Number(event.target.value) }))}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    />
                    {errors.amount && <span className="text-xs text-danger">{errors.amount}</span>}
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Category</span>
                    <select
                      value={formState.category}
                      onChange={(event) => setFormState((prev) => ({ ...prev, category: event.target.value as ExpenseCategory }))}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Payment Method</span>
                    <select
                      value={formState.paymentMethod}
                      onChange={(event) =>
                        setFormState((prev) => ({ ...prev, paymentMethod: event.target.value as PaymentMethod }))
                      }
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    >
                      {paymentMethods.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Date</span>
                    <input
                      type="date"
                      value={formState.date}
                      onChange={(event) => setFormState((prev) => ({ ...prev, date: event.target.value }))}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Reimbursable</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFormState((prev) => ({ ...prev, reimbursable: !prev.reimbursable }))}
                        className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
                          formState.reimbursable ? 'bg-success' : 'bg-slate-700'
                        }`}
                      >
                        <span
                          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 transform rounded-full bg-white transition-all ${
                            formState.reimbursable ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                      <span className="text-xs text-slate-400">
                        {formState.reimbursable ? 'Marked as reimbursable' : 'Not reimbursable'}
                      </span>
                    </div>
                  </label>
                </div>

                <div className="mt-6 space-y-4 text-sm">
                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Tags</span>
                    <TagInput value={formState.tags} onChange={(tags) => setFormState((prev) => ({ ...prev, tags }))} />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="text-xs uppercase tracking-wide text-slate-400">Notes</span>
                    <textarea
                      value={formState.notes}
                      onChange={(event) => setFormState((prev) => ({ ...prev, notes: event.target.value }))}
                      rows={3}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-200 focus:border-primary-400 focus:outline-none"
                    />
                  </label>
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
                    onClick={handleSubmit}
                    className="rounded-lg bg-primary-500 px-4 py-2 font-medium text-white hover:bg-primary-400"
                  >
                    Save Expense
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
