import type { Transaction, CategoryBreakdown, MonthlyTrend } from '../types';

export const generateId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (dateStr: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr));

export const getMonthYear = (date: Date = new Date()) => ({
  month: date.getMonth() + 1,
  year: date.getFullYear(),
});

export const filterByMonth = (
  transactions: Transaction[],
  month: number,
  year: number
) =>
  transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() + 1 === month && d.getFullYear() === year;
  });

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#40916C',
  Travel: '#457B9D',
  Education: '#7B5EA7',
  Shopping: '#E76F51',
  Entertainment: '#F4A261',
  Bills: '#E9C46A',
  Health: '#E63946',
  Other: '#8D99AE',
  Salary: '#2D6A4F',
  Freelance: '#52B788',
  'Pocket Money': '#74C69D',
  Scholarship: '#A8DADC',
  Gift: '#C9A84C',
};

export const getCategoryBreakdown = (
  transactions: Transaction[]
): CategoryBreakdown[] => {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const total = expenses.reduce((s, t) => s + t.amount, 0);
  const map: Record<string, number> = {};
  expenses.forEach((t) => {
    map[t.category] = (map[t.category] ?? 0) + t.amount;
  });
  return Object.entries(map)
    .map(([cat, amt]) => ({
      category: cat,
      amount: amt,
      percentage: total > 0 ? Math.round((amt / total) * 100) : 0,
      color: CATEGORY_COLORS[cat] ?? '#8D99AE',
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const getMonthlyTrends = (
  transactions: Transaction[],
  months = 6
): MonthlyTrend[] => {
  const result: MonthlyTrend[] = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const m = d.getMonth() + 1;
    const y = d.getFullYear();
    const filtered = filterByMonth(transactions, m, y);
    const income = filtered
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const expenses = filtered
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    result.push({
      month: d.toLocaleString('en-IN', { month: 'short', year: '2-digit' }),
      income,
      expenses,
      savings: Math.max(0, income - expenses),
    });
  }
  return result;
};

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry',
];
