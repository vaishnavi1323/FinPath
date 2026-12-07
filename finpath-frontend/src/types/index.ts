export type LifeStage = 'student' | 'first_job' | 'family' | 'self_employed';
export type TransactionType = 'income' | 'expense';
export type ExpenseCategory =
  | 'Food' | 'Travel' | 'Education' | 'Shopping'
  | 'Entertainment' | 'Bills' | 'Health' | 'Other';
export type IncomeCategory =
  | 'Pocket Money' | 'Salary' | 'Freelance'
  | 'Scholarship' | 'Gift' | 'Other';
export type TransactionCategory = ExpenseCategory | IncomeCategory;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  description: string;
  date: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  category: ExpenseCategory;
  monthlyLimit: number;
  month: number;
  year: number;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  monthlyContribution?: number;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name?: string;
  lifeStage: LifeStage;
  ageRange: string;
  state: string;
  monthlyIncome: number;
  incomeFrequency: 'monthly' | 'weekly' | 'irregular';
  goals: string[];
  monthlySavingsTarget?: number;
  createdAt: string;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}
