import type { Budget, Goal, Transaction, UserProfile } from '../types';

const NOW_DATE = new Date();
const NOW = NOW_DATE.toISOString();

function monthIso(offsetMonths: number, day: number): string {
  const d = new Date(NOW_DATE.getFullYear(), NOW_DATE.getMonth() + offsetMonths, day);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

const CUR_MONTH = NOW_DATE.getMonth() + 1;
const CUR_YEAR = NOW_DATE.getFullYear();

export const demoTransactions: Transaction[] = [
  { id: '1', type: 'income', amount: 45000, category: 'Salary', description: 'Monthly salary', date: monthIso(0, 1), createdAt: NOW },
  { id: '2', type: 'expense', amount: 8500, category: 'Food', description: 'Groceries & dining', date: monthIso(0, 3), createdAt: NOW },
  { id: '3', type: 'expense', amount: 3200, category: 'Travel', description: 'Metro & cab rides', date: monthIso(0, 4), createdAt: NOW },
  { id: '4', type: 'expense', amount: 1200, category: 'Entertainment', description: 'OTT subscriptions', date: monthIso(0, 5), createdAt: NOW },
  { id: '5', type: 'expense', amount: 4500, category: 'Bills', description: 'Electricity & internet', date: monthIso(0, 6), createdAt: NOW },
  { id: '6', type: 'expense', amount: 2800, category: 'Shopping', description: 'Clothing', date: monthIso(0, 6), createdAt: NOW },
  { id: '7', type: 'expense', amount: 1500, category: 'Health', description: 'Pharmacy & checkup', date: monthIso(0, 7), createdAt: NOW },
  { id: '8', type: 'income', amount: 8000, category: 'Freelance', description: 'Design project', date: monthIso(0, 7), createdAt: NOW },
  { id: '9', type: 'expense', amount: 2200, category: 'Education', description: 'Online course', date: monthIso(0, 7), createdAt: NOW },
  // Previous month data for trends
  { id: '10', type: 'income', amount: 45000, category: 'Salary', description: 'Monthly salary', date: monthIso(-1, 1), createdAt: NOW },
  { id: '11', type: 'expense', amount: 7800, category: 'Food', description: 'Groceries', date: monthIso(-1, 5), createdAt: NOW },
  { id: '12', type: 'expense', amount: 2900, category: 'Travel', description: 'Commute', date: monthIso(-1, 10), createdAt: NOW },
  { id: '13', type: 'expense', amount: 3800, category: 'Shopping', description: 'Electronics', date: monthIso(-1, 15), createdAt: NOW },
  { id: '14', type: 'expense', amount: 4200, category: 'Bills', description: 'Utilities', date: monthIso(-1, 20), createdAt: NOW },
  // Two months ago data
  { id: '15', type: 'income', amount: 45000, category: 'Salary', description: 'Monthly salary', date: monthIso(-2, 1), createdAt: NOW },
  { id: '16', type: 'expense', amount: 9100, category: 'Food', description: 'Groceries & restaurants', date: monthIso(-2, 8), createdAt: NOW },
  { id: '17', type: 'expense', amount: 3500, category: 'Travel', description: 'Weekend trip', date: monthIso(-2, 15), createdAt: NOW },
  { id: '18', type: 'expense', amount: 2000, category: 'Entertainment', description: 'Concert tickets', date: monthIso(-2, 20), createdAt: NOW },
];

export const demoUser: UserProfile = {
  id: 'demo-user',
  name: 'Demo User',
  lifeStage: 'first_job',
  ageRange: '22-27',
  state: 'Maharashtra',
  monthlyIncome: 45000,
  incomeFrequency: 'monthly',
  goals: ['Emergency savings', 'Travel'],
  monthlySavingsTarget: 8000,
  createdAt: NOW,
};

export const demoBudgets: Budget[] = [
  { id: 'b1', category: 'Food', monthlyLimit: 10000, month: CUR_MONTH, year: CUR_YEAR },
  { id: 'b2', category: 'Travel', monthlyLimit: 4000, month: CUR_MONTH, year: CUR_YEAR },
  { id: 'b3', category: 'Entertainment', monthlyLimit: 2000, month: CUR_MONTH, year: CUR_YEAR },
  { id: 'b4', category: 'Shopping', monthlyLimit: 3000, month: CUR_MONTH, year: CUR_YEAR },
  { id: 'b5', category: 'Bills', monthlyLimit: 5000, month: CUR_MONTH, year: CUR_YEAR },
];

export const demoGoals: Goal[] = [
  { id: 'g1', title: 'Emergency Fund', targetAmount: 100000, currentAmount: 25000, targetDate: '2027-06-30', monthlyContribution: 5000, createdAt: NOW },
  { id: 'g2', title: 'Goa Trip', targetAmount: 30000, currentAmount: 12000, targetDate: '2027-03-01', monthlyContribution: 3000, createdAt: NOW },
];
