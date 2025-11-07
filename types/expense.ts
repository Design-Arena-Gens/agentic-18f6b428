export type ExpenseCategory =
  | 'Housing'
  | 'Utilities'
  | 'Transportation'
  | 'Food'
  | 'Healthcare'
  | 'Personal'
  | 'Entertainment'
  | 'Education'
  | 'Savings'
  | 'Other';

export type PaymentMethod = 'Cash' | 'Debit Card' | 'Credit Card' | 'Bank Transfer' | 'Digital Wallet';

export interface ExpenseEntry {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  paymentMethod: PaymentMethod;
  date: string;
  tags: string[];
  notes?: string;
  reimbursable: boolean;
}

export interface BudgetConfig {
  monthlyLimit: number;
  categoryLimits: Record<ExpenseCategory, number>;
}

export interface ExpenseFilters {
  category: ExpenseCategory | 'All';
  paymentMethod: PaymentMethod | 'All';
  reimbursable: 'all' | 'reimbursable' | 'non-reimbursable';
  dateRange: {
    from?: string;
    to?: string;
  };
  search: string;
}
