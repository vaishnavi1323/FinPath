import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate, filterByMonth, getCategoryBreakdown, getMonthlyTrends, CATEGORY_COLORS } from '../utils/helpers';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Wallet, PiggyBank, ArrowUpRight, ArrowDownRight, Info, BookOpen, Search } from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const s = {
  page: { fontFamily: 'Manrope, Inter, sans-serif' },
  header: { marginBottom: 28 },
  h1: { fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' },
  sub: { fontSize: 14, color: '#6C6C70' },
  summaryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  cardLabel: { fontSize: 12, fontWeight: 600, color: '#6C6C70', textTransform: 'uppercase' as const, letterSpacing: 0.5, marginBottom: 8 },
  cardValue: { fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4 },
  cardBadge: (pos: boolean) => ({ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: pos ? '#40916C' : '#D62828', backgroundColor: pos ? '#EBF7F2' : '#FDE8E8', borderRadius: 100, padding: '2px 8px' }),
  chartsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 },
  chartCard: { backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  chartTitle: { fontSize: 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 16 },
  bottomRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 },
  txList: { listStyle: 'none', padding: 0, margin: 0 },
  txItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid #F5F5F5' },
  txIcon: (income: boolean) => ({ width: 36, height: 36, borderRadius: 10, backgroundColor: income ? '#EBF7F2' : '#FDF1EE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }),
  txInfo: { flex: 1, minWidth: 0 },
  txDesc: { fontSize: 14, fontWeight: 600, color: '#1C1C1E', marginBottom: 2, whiteSpace: 'nowrap' as const, overflow: 'hidden', textOverflow: 'ellipsis' },
  txMeta: { fontSize: 12, color: '#6C6C70' },
  txAmount: (income: boolean) => ({ fontSize: 15, fontWeight: 700, color: income ? '#40916C' : '#D62828', flexShrink: 0 }),
  insightCard: { display: 'flex', gap: 12, padding: '14px 16px', backgroundColor: '#F0F7F4', borderRadius: 12, marginBottom: 10 },
  insightIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#D6EDE4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  insightText: { fontSize: 13, color: '#1C1C1E', lineHeight: 1.5, fontWeight: 500 },
  demoNote: { display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#FBF6EC', borderRadius: 10, padding: '10px 14px', marginBottom: 24, fontSize: 13, color: '#8A6914', fontWeight: 500 },
  filterRow: { display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' as const },
  filterSelect: { padding: '8px 12px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 13, fontWeight: 600, color: '#3A3A3C', backgroundColor: '#fff', cursor: 'pointer', outline: 'none', fontFamily: 'inherit' },
};

function SummaryCard({ label, value, icon: Icon, color, bg, change }: {
  label: string; value: string; icon: React.ElementType; color: string; bg: string; change?: { val: string; positive: boolean };
}) {
  return (
    <div style={s.card}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={s.cardLabel}>{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div style={s.cardValue}>{value}</div>
      {change && (
        <div style={s.cardBadge(change.positive)}>
          {change.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change.val}
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { transactions, budgets, goals, user } = useFinance();
  const [{ m: initialMonth, y: initialYear }] = useState(() => {
    const curNow = new Date();
    const curM = curNow.getMonth() + 1;
    const curY = curNow.getFullYear();
    if (filterByMonth(transactions, curM, curY).length > 0 || transactions.length === 0) {
      return { m: curM, y: curY };
    }
    const latest = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    const d = new Date(latest.date);
    return { m: d.getMonth() + 1, y: d.getFullYear() };
  });
  const [selMonth, setSelMonth] = useState(initialMonth);
  const [selYear, setSelYear] = useState(initialYear);

  const monthTx = filterByMonth(transactions, selMonth, selYear);
  const totalIncome = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const remaining = totalIncome - totalExpenses;
  const savings = Math.max(0, remaining);

  const breakdown = getCategoryBreakdown(monthTx);
  const trends = getMonthlyTrends(transactions, 6);
  const recent = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  // Insights
  const insights: string[] = [];
  const prevMonth = selMonth === 1 ? 12 : selMonth - 1;
  const prevYear = selMonth === 1 ? selYear - 1 : selYear;
  const prevTx = filterByMonth(transactions, prevMonth, prevYear);
  const prevExp = prevTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  if (prevExp > 0 && totalExpenses > prevExp) insights.push(`Your expenses are ${Math.round(((totalExpenses - prevExp) / prevExp) * 100)}% higher than last month.`);
  if (savings > 0) insights.push(`You have saved ${formatCurrency(savings)} this month. Great work!`);
  if (monthTx.length === 0) insights.push('No transactions recorded for this month. Add income and expenses to see your insights.');
  if (goals.length > 0) insights.push(`You have ${goals.length} active savings goal${goals.length > 1 ? 's' : ''}. Keep tracking your progress!`);
  const foodBudget = budgets.find((b) => b.category === 'Food' && b.month === selMonth && b.year === selYear);
  const foodSpent = monthTx.filter((t) => t.type === 'expense' && t.category === 'Food').reduce((s, t) => s + t.amount, 0);
  if (foodBudget && foodSpent / foodBudget.monthlyLimit > 0.8) insights.push(`You have used ${Math.round((foodSpent / foodBudget.monthlyLimit) * 100)}% of your food budget.`);

  const years = [2025, 2026, 2027];

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <h1 style={s.h1}>
          {user?.name ? `Welcome back, ${user.name.split(' ')[0]}` : 'Your Dashboard'}
        </h1>
        <p style={s.sub}>Here is your financial overview for {MONTHS[selMonth - 1]} {selYear}</p>
      </div>

      {/* Demo notice */}
      <div style={s.demoNote}>
        <Info size={16} />
        <span>Demo data loaded. Add your own transactions to see personalised insights.</span>
      </div>

      {/* Filters */}
      <div style={s.filterRow}>
        <select style={s.filterSelect} value={selMonth} onChange={(e) => setSelMonth(Number(e.target.value))}>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        <select style={s.filterSelect} value={selYear} onChange={(e) => setSelYear(Number(e.target.value))}>
          {years.map((y) => <option key={y}>{y}</option>)}
        </select>
      </div>

      {/* Summary cards */}
      <div style={s.summaryGrid}>
        <SummaryCard label="Total Income" value={formatCurrency(totalIncome)} icon={TrendingUp} color="#2D6A4F" bg="#F0F7F4" />
        <SummaryCard label="Total Expenses" value={formatCurrency(totalExpenses)} icon={TrendingDown} color="#D62828" bg="#FDE8E8" />
        <SummaryCard label="Savings" value={formatCurrency(savings)} icon={PiggyBank} color="#40916C" bg="#EBF7F2" />
        <SummaryCard label="Balance" value={formatCurrency(remaining)} icon={Wallet} color="#C9A84C" bg="#FBF6EC" />
      </div>

      {/* Charts row */}
      <div style={{ ...s.chartsRow, gridTemplateColumns: window.innerWidth < 768 ? '1fr' : '1fr 1fr' }}>
        {/* Trend chart */}
        <div style={s.chartCard}>
          <div style={s.chartTitle}>Income vs Expenses (6 months)</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={trends} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6C6C70' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6C6C70' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 10, border: '1px solid #F0EDE8', fontSize: 12 }} />
              <Bar dataKey="income" fill="#74C69D" radius={[4, 4, 0, 0]} name="Income" />
              <Bar dataKey="expenses" fill="#F4A261" radius={[4, 4, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut chart */}
        <div style={s.chartCard}>
          <div style={s.chartTitle}>Expense Breakdown</div>
          {breakdown.length > 0 ? (
            <div style={{ width: '100%', height: 240 }}>
              <PieChart width={340} height={220} style={{ margin: '0 auto' }}>
                <Pie data={breakdown} cx="50%" cy="45%" innerRadius={58} outerRadius={88} dataKey="amount" nameKey="category" paddingAngle={2}>
                  {breakdown.map((entry) => (
                    <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category] ?? '#8D99AE'} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 10, border: '1px solid #F0EDE8', fontSize: 12 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </div>
          ) : (
            <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6C6C70', fontSize: 14 }}>
              No expenses recorded for this period
            </div>
          )}
        </div>
      </div>

      {/* Bottom row: recent tx + insights */}
      <div style={{ ...s.bottomRow, gridTemplateColumns: window.innerWidth < 768 ? '1fr' : '1fr 1fr' }}>
        {/* Recent transactions */}
        <div style={s.chartCard}>
          <div style={s.chartTitle}>Recent Transactions</div>
          {recent.length === 0 ? (
            <p style={{ color: '#6C6C70', fontSize: 14 }}>No transactions yet.</p>
          ) : (
            <ul style={s.txList}>
              {recent.map((tx) => (
                <li key={tx.id} style={s.txItem}>
                  <div style={s.txIcon(tx.type === 'income')}>
                    {tx.type === 'income' ? <ArrowUpRight size={16} color="#40916C" /> : <ArrowDownRight size={16} color="#D62828" />}
                  </div>
                  <div style={s.txInfo}>
                    <div style={s.txDesc}>{tx.description}</div>
                    <div style={s.txMeta}>{tx.category} · {formatDate(tx.date)}</div>
                  </div>
                  <div style={s.txAmount(tx.type === 'income')}>
                    {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Insights */}
        <div style={s.chartCard}>
          <div style={s.chartTitle}>Financial Insights</div>
          {insights.length === 0 ? (
            <p style={{ color: '#6C6C70', fontSize: 14 }}>Add more transactions to see insights.</p>
          ) : (
            insights.map((insight, i) => (
              <div key={i} style={s.insightCard}>
                <div style={s.insightIcon}><Info size={14} color="#2D6A4F" /></div>
                <div style={s.insightText}>{insight}</div>
              </div>
            ))
          )}

          {/* Goals summary */}
          {goals.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#1C1C1E', marginBottom: 12 }}>Savings Goals</div>
              {goals.map((g) => {
                const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>{g.title}</span>
                      <span style={{ fontSize: 12, color: '#6C6C70' }}>{pct}%</span>
                    </div>
                    <div style={{ height: 6, backgroundColor: '#F0EDE8', borderRadius: 3 }}>
                      <div style={{ height: 6, backgroundColor: '#2D6A4F', borderRadius: 3, width: `${pct}%`, transition: 'width 0.3s' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                      <span style={{ fontSize: 11, color: '#6C6C70' }}>{formatCurrency(g.currentAmount)} saved</span>
                      <span style={{ fontSize: 11, color: '#6C6C70' }}>{formatCurrency(g.targetAmount)} goal</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Life-Stage Recommendations: Learning & Scheme Discovery */}
      <div style={{ ...s.bottomRow, gridTemplateColumns: window.innerWidth < 768 ? '1fr' : '1fr 1fr' }}>
        <div style={s.chartCard}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={17} color="#2D6A4F" />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E' }}>Recommended Learning</span>
            </div>
            <button onClick={() => navigate('/app/learn')} style={{ background: 'none', border: 'none', color: '#2D6A4F', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
              Explore all →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(user?.lifeStage === 'student'
              ? [
                  { title: 'Budgeting Basics (50/30/20)', tag: '4 min read' },
                  { title: 'Emergency Fund for Students', tag: '3 min read' },
                  { title: 'Understanding Compound Interest', tag: '5 min read' },
                ]
              : user?.lifeStage === 'self_employed'
              ? [
                  { title: 'Emergency Fund (6–12 Months Buffer)', tag: '3 min read' },
                  { title: 'Understanding Inflation', tag: '4 min read' },
                  { title: 'Savings Products in India (PPF, FD)', tag: '6 min read' },
                ]
              : [
                  { title: 'Emergency Fund Essentials', tag: '3 min read' },
                  { title: 'Savings Products in India', tag: '6 min read' },
                  { title: 'Mutual Funds & SIPs Explained', tag: '7 min read' },
                ]
            ).map((topic) => (
              <button
                key={topic.title}
                onClick={() => navigate('/app/learn')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 12, backgroundColor: '#FAF8F5', border: '1px solid #F0EDE8', cursor: 'pointer', textAlign: 'left' }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>{topic.title}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#2D6A4F', backgroundColor: '#F0F7F4', padding: '3px 8px', borderRadius: 100 }}>{topic.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={s.chartCard}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Search size={17} color="#2D6A4F" />
              <span style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E' }}>Scheme Discovery — India</span>
            </div>
            <button onClick={() => navigate('/app/schemes')} style={{ background: 'none', border: 'none', color: '#2D6A4F', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
              View schemes →
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(user?.lifeStage === 'student'
              ? [
                  { name: 'National Scholarship Portal (NSP)', cat: 'Scholarship' },
                  { name: 'PM Skill Development Scheme (PMKVY)', cat: 'Skill Development' },
                  { name: 'PM Jan Dhan Yojana', cat: 'Savings' },
                ]
              : user?.lifeStage === 'family'
              ? [
                  { name: 'Sukanya Samriddhi Yojana (SSY)', cat: 'Savings' },
                  { name: 'Atal Pension Yojana (APY)', cat: 'Retirement' },
                  { name: 'Beti Bachao Beti Padhao', cat: 'Women' },
                ]
              : user?.lifeStage === 'self_employed'
              ? [
                  { name: 'PM Mudra Yojana (PMMY)', cat: 'Entrepreneurship' },
                  { name: 'Atal Pension Yojana (APY)', cat: 'Retirement' },
                  { name: 'PM Jan Dhan Yojana', cat: 'Savings' },
                ]
              : [
                  { name: 'PM Jan Dhan Yojana', cat: 'Savings' },
                  { name: 'Atal Pension Yojana (APY)', cat: 'Retirement' },
                  { name: 'PM Skill Development Scheme (PMKVY)', cat: 'Skill Development' },
                ]
            ).map((sc) => (
              <button
                key={sc.name}
                onClick={() => navigate('/app/schemes')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 12, backgroundColor: '#FAF8F5', border: '1px solid #F0EDE8', cursor: 'pointer', textAlign: 'left' }}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>{sc.name}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#457B9D', backgroundColor: '#EBF4F9', padding: '3px 8px', borderRadius: 100 }}>{sc.cat}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
