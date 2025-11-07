'use client';

import { useMemo, useState } from 'react';
import { defaultBudget, defaultExpenses } from '@/lib/defaults';
import { filterExpenses, getBudgetStatus, getCashFlowInsights, getMonthlySummary } from '@/lib/analytics';
import { usePersistentState } from '@/lib/usePersistentState';
import type { BudgetConfig, ExpenseEntry, ExpenseFilters } from '@/types/expense';
import SummaryCards from '@/components/SummaryCards';
import FilterBar from '@/components/FilterBar';
import ExpenseTable from '@/components/ExpenseTable';
import BudgetOverview from '@/components/BudgetOverview';
import CashFlowChart from '@/components/CashFlowChart';
import ExpenseForm from '@/components/ExpenseForm';
import BudgetForm from '@/components/BudgetForm';

const defaultFilterState: ExpenseFilters = {
  category: 'All',
  paymentMethod: 'All',
  reimbursable: 'all',
  dateRange: {},
  search: ''
};

export default function ExpenseManager() {
  const [expenses, setExpenses] = usePersistentState<ExpenseEntry[]>(
    'ledgerflow:expenses',
    defaultExpenses
  );
  const [budget, setBudget] = usePersistentState<BudgetConfig>('ledgerflow:budget', defaultBudget);
  const [filters, setFilters] = useState<ExpenseFilters>(defaultFilterState);
  const [editingExpense, setEditingExpense] = useState<ExpenseEntry | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showBudgetForm, setShowBudgetForm] = useState(false);

  const filteredExpenses = useMemo(() => filterExpenses(expenses, filters), [expenses, filters]);
  const monthlySummary = useMemo(() => getMonthlySummary(expenses), [expenses]);
  const budgetStatus = useMemo(() => getBudgetStatus(expenses, budget), [expenses, budget]);
  const cashFlow = useMemo(() => getCashFlowInsights(expenses), [expenses]);

  const handleSaveExpense = (entry: ExpenseEntry) => {
    setExpenses((prev) => {
      const exists = prev.find((item) => item.id === entry.id);
      if (exists) {
        return prev.map((item) => (item.id === entry.id ? entry : item));
      }
      return [entry, ...prev];
    });
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const handleDuplicateExpense = (expense: ExpenseEntry) => {
    const duplicated: ExpenseEntry = {
      ...expense,
      id: crypto.randomUUID(),
      date: new Date().toISOString()
    };
    setExpenses((prev) => [duplicated, ...prev]);
  };

  const handleResetData = () => {
    setExpenses(defaultExpenses);
    setBudget(defaultBudget);
    setFilters(defaultFilterState);
  };

  const handleSaveBudget = (nextBudget: BudgetConfig) => {
    setBudget(nextBudget);
    setShowBudgetForm(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-200">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-400">
              LedgerFlow
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Expense Management Console</h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-400">
              Gain clarity on company spending, control budgets, and automate reimbursement workflows.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingExpense(null);
                setShowForm(true);
              }}
              className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white shadow hover:bg-primary-400"
            >
              New Expense
            </button>
            <button
              type="button"
              onClick={() => setShowBudgetForm(true)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:border-primary-400 hover:text-white"
            >
              Adjust Budget
            </button>
            <button
              type="button"
              onClick={handleResetData}
              className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-400 hover:text-white"
            >
              Reset Data
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-6 py-6">
        <SummaryCards summary={monthlySummary} budget={budgetStatus} cashFlow={cashFlow} />

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <FilterBar filters={filters} onChange={setFilters} expenses={expenses} />
            <ExpenseTable
              expenses={filteredExpenses}
              onEdit={(expense) => {
                setEditingExpense(expense);
                setShowForm(true);
              }}
              onDelete={handleDeleteExpense}
              onDuplicate={handleDuplicateExpense}
            />
          </div>
          <div className="space-y-6">
            <BudgetOverview budget={budgetStatus} />
            <CashFlowChart data={cashFlow} />
          </div>
        </section>
      </main>

      <ExpenseForm
        open={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingExpense(null);
        }}
        onSubmit={handleSaveExpense}
        initialValue={editingExpense}
      />

      <BudgetForm
        open={showBudgetForm}
        initialValue={budget}
        onClose={() => setShowBudgetForm(false)}
        onSubmit={handleSaveBudget}
      />
    </div>
  );
}
