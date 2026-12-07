import { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, filterByMonth } from '../utils/helpers';
import type { Budget, ExpenseCategory } from '../types';
import { Plus, Pencil, Trash2, AlertTriangle, CheckCircle, X, TrendingDown } from 'lucide-react';

const EXPENSE_CATS: ExpenseCategory[] = ['Food', 'Travel', 'Education', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Other'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const s = {
  page: { fontFamily: 'Manrope, Inter, sans-serif' },
  header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap' as const, gap: 12 },
  h1: { fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' },
  sub: { fontSize: 14, color: '#6C6C70' },
  btnPrimary: { backgroundColor: '#2D6A4F', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 18px', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 },
  filterRow: { display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' as const },
  filterSelect: { padding: '8px 12px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 13, fontWeight: 600, color: '#3A3A3C', backgroundColor: '#fff', cursor: 'pointer', outline: 'none', fontFamily: 'inherit' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 28 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  cardHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  catBadge: { fontSize: 14, fontWeight: 700, color: '#1C1C1E' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '5px', borderRadius: 7, display: 'inline-flex', alignItems: 'center' },
  progressBg: { height: 8, backgroundColor: '#F0EDE8', borderRadius: 4, marginBottom: 10, overflow: 'hidden' },
  progressFill: (pct: number) => ({
    height: 8, borderRadius: 4,
    backgroundColor: pct >= 100 ? '#D62828' : pct >= 80 ? '#E9B949' : '#2D6A4F',
    width: `${Math.min(100, pct)}%`,
    transition: 'width 0.4s ease',
  }),
  amountRow: { display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6C6C70', marginBottom: 8 },
  warningBadge: (over: boolean, near: boolean) => ({
    display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, borderRadius: 100, padding: '4px 10px',
    backgroundColor: over ? '#FDE8E8' : near ? '#FEF9EC' : '#EBF7F2',
    color: over ? '#D62828' : near ? '#8A6914' : '#40916C',
  }),
  summaryCard: { backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: 24 },
  summaryRow: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 },
  summaryItem: { textAlign: 'center' as const },
  summaryVal: { fontSize: 22, fontWeight: 800, color: '#1C1C1E', marginBottom: 2 },
  summaryLabel: { fontSize: 12, color: '#6C6C70', fontWeight: 500 },
  emptyState: { textAlign: 'center' as const, padding: '48px 24px', color: '#6C6C70', backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8' },
  // Modal
  overlay: { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 },
  modal: { backgroundColor: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 440, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
  field: { marginBottom: 16 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 },
  input: { width: '100%', padding: '10px 13px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const },
  select: { width: '100%', padding: '10px 13px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const, backgroundColor: '#fff' },
  modalActions: { display: 'flex', gap: 10, marginTop: 20 },
  btnDanger: { flex: 1, backgroundColor: '#FDE8E8', color: '#D62828', border: 'none', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer' },
};

interface BudgetModalProps {
  budget: Budget | null;
  month: number;
  year: number;
  existingCats: ExpenseCategory[];
  onClose: () => void;
  onSave: (data: Omit<Budget, 'id'>) => void;
  onDelete?: () => void;
}

function BudgetModal({ budget, month, year, existingCats, onClose, onSave, onDelete }: BudgetModalProps) {
  const isEdit = budget !== null;
  const availableCats = isEdit ? EXPENSE_CATS : EXPENSE_CATS.filter((c) => !existingCats.includes(c));
  const [category, setCategory] = useState<ExpenseCategory>(budget?.category ?? availableCats[0] ?? 'Other');
  const [limit, setLimit] = useState(budget?.monthlyLimit?.toString() ?? '');

  const valid = limit !== '' && Number(limit) > 0;

  return (
    <div style={s.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#1C1C1E' }}>{isEdit ? 'Edit' : 'Set'} Budget</span>
          <button style={{ ...s.iconBtn, color: '#6C6C70' }} onClick={onClose}><X size={20} /></button>
        </div>
        <div style={s.field}>
          <label style={s.label}>Category</label>
          {isEdit ? (
            <div style={{ padding: '10px 13px', backgroundColor: '#F5F5F5', borderRadius: 10, fontSize: 14, fontWeight: 600, color: '#1C1C1E' }}>{category}</div>
          ) : (
            <select style={s.select} value={category} onChange={(e) => setCategory(e.target.value as ExpenseCategory)}>
              {availableCats.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
        </div>
        <div style={s.field}>
          <label style={s.label}>Monthly limit (₹) *</label>
          <input style={s.input} type="number" min="1" placeholder="e.g. 5000" value={limit} onChange={(e) => setLimit(e.target.value)} />
        </div>
        <p style={{ fontSize: 12, color: '#6C6C70', marginBottom: 16 }}>
          Budget is for {MONTHS[month - 1]} {year}. You can set a new one each month.
        </p>
        <div style={s.modalActions}>
          {isEdit && onDelete && (
            <button style={s.btnDanger} onClick={onDelete}>Remove</button>
          )}
          <button
            style={{ ...s.btnPrimary, flex: 2, justifyContent: 'center' }}
            disabled={!valid || (!isEdit && availableCats.length === 0)}
            onClick={() => valid && onSave({ category, monthlyLimit: Number(limit), month, year })}
          >
            {isEdit ? 'Save Changes' : 'Set Budget'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BudgetPage() {
  const { transactions, budgets, addBudget, updateBudget, deleteBudget } = useFinance();
  const [{ m: initialMonth, y: initialYear }] = useState(() => {
    const curNow = new Date();
    const curM = curNow.getMonth() + 1;
    const curY = curNow.getFullYear();
    if (budgets.some((b) => b.month === curM && b.year === curY) || budgets.length === 0) {
      return { m: curM, y: curY };
    }
    const latest = [...budgets].sort((a, b) => (b.year * 12 + b.month) - (a.year * 12 + a.month))[0];
    return { m: latest.month, y: latest.year };
  });
  const [selMonth, setSelMonth] = useState(initialMonth);
  const [selYear, setSelYear] = useState(initialYear);
  const [showModal, setShowModal] = useState(false);
  const [editBudget, setEditBudget] = useState<Budget | null>(null);

  const monthBudgets = budgets.filter((b) => b.month === selMonth && b.year === selYear);
  const monthTx = filterByMonth(transactions, selMonth, selYear);

  const budgetData = useMemo(() =>
    monthBudgets.map((b) => {
      const spent = monthTx.filter((t) => t.type === 'expense' && t.category === b.category).reduce((s, t) => s + t.amount, 0);
      const pct = b.monthlyLimit > 0 ? Math.round((spent / b.monthlyLimit) * 100) : 0;
      return { ...b, spent, pct, remaining: Math.max(0, b.monthlyLimit - spent) };
    }),
    [monthBudgets, monthTx]
  );

  const totalBudget = budgetData.reduce((s, b) => s + b.monthlyLimit, 0);
  const totalSpent = budgetData.reduce((s, b) => s + b.spent, 0);
  const overBudgetCount = budgetData.filter((b) => b.pct >= 100).length;
  const nearBudgetCount = budgetData.filter((b) => b.pct >= 80 && b.pct < 100).length;

  const existingCats = monthBudgets.map((b) => b.category);
  const years = [2025, 2026, 2027];

  const handleSave = (data: Omit<Budget, 'id'>) => {
    if (editBudget) {
      updateBudget({ ...editBudget, ...data });
    } else {
      addBudget(data);
    }
    setShowModal(false);
    setEditBudget(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this budget?')) {
      deleteBudget(id);
      setShowModal(false);
      setEditBudget(null);
    }
  };

  const openAdd = () => { setEditBudget(null); setShowModal(true); };
  const openEdit = (b: Budget) => { setEditBudget(b); setShowModal(true); };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.h1}>Budget Planner</h1>
          <p style={s.sub}>Set and track monthly spending limits by category</p>
        </div>
        <button style={s.btnPrimary} onClick={openAdd} disabled={existingCats.length === EXPENSE_CATS.length}>
          <Plus size={16} /> Set Budget
        </button>
      </div>

      {/* Month filter */}
      <div style={s.filterRow}>
        <select style={s.filterSelect} value={selMonth} onChange={(e) => setSelMonth(Number(e.target.value))}>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        <select style={s.filterSelect} value={selYear} onChange={(e) => setSelYear(Number(e.target.value))}>
          {years.map((y) => <option key={y}>{y}</option>)}
        </select>
      </div>

      {/* Summary */}
      {budgetData.length > 0 && (
        <div style={s.summaryCard}>
          <div style={s.summaryRow}>
            <div style={s.summaryItem}>
              <div style={s.summaryVal}>{formatCurrency(totalBudget)}</div>
              <div style={s.summaryLabel}>Total budgeted</div>
            </div>
            <div style={s.summaryItem}>
              <div style={{ ...s.summaryVal, color: totalSpent > totalBudget ? '#D62828' : '#1C1C1E' }}>{formatCurrency(totalSpent)}</div>
              <div style={s.summaryLabel}>Total spent</div>
            </div>
            <div style={s.summaryItem}>
              <div style={{ ...s.summaryVal, color: '#40916C' }}>{formatCurrency(Math.max(0, totalBudget - totalSpent))}</div>
              <div style={s.summaryLabel}>Total remaining</div>
            </div>
            <div style={s.summaryItem}>
              <div style={{ ...s.summaryVal, color: overBudgetCount > 0 ? '#D62828' : '#40916C' }}>{overBudgetCount}</div>
              <div style={s.summaryLabel}>Over budget</div>
            </div>
          </div>
        </div>
      )}

      {/* Warning alerts */}
      {overBudgetCount > 0 && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', backgroundColor: '#FDE8E8', borderRadius: 12, padding: '14px 16px', marginBottom: 16 }}>
          <AlertTriangle size={18} color="#D62828" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 13, color: '#D62828', fontWeight: 600 }}>
            {overBudgetCount} budget{overBudgetCount > 1 ? 's' : ''} exceeded this month. Consider reviewing your spending in those categories.
          </div>
        </div>
      )}
      {nearBudgetCount > 0 && overBudgetCount === 0 && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', backgroundColor: '#FEF9EC', borderRadius: 12, padding: '14px 16px', marginBottom: 16 }}>
          <AlertTriangle size={18} color="#8A6914" style={{ flexShrink: 0, marginTop: 1 }} />
          <div style={{ fontSize: 13, color: '#8A6914', fontWeight: 600 }}>
            {nearBudgetCount} budget{nearBudgetCount > 1 ? 's are' : ' is'} running low (80%+). Keep an eye on your spending.
          </div>
        </div>
      )}

      {/* Budget cards */}
      {budgetData.length === 0 ? (
        <div style={s.emptyState}>
          <TrendingDown size={36} style={{ marginBottom: 12, opacity: 0.3 }} />
          <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>No budgets set for {MONTHS[selMonth - 1]} {selYear}</p>
          <p style={{ fontSize: 14 }}>Click "Set Budget" to create your first spending limit.</p>
        </div>
      ) : (
        <div style={s.grid}>
          {budgetData.map((b) => {
            const isOver = b.pct >= 100;
            const isNear = b.pct >= 80 && !isOver;
            return (
              <div key={b.id} style={{ ...s.card, border: `1px solid ${isOver ? '#FCA5A5' : isNear ? '#FCD34D' : '#F0EDE8'}` }}>
                <div style={s.cardHeader}>
                  <span style={s.catBadge}>{b.category}</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button style={{ ...s.iconBtn, color: '#6C6C70' }} onClick={() => openEdit(b)}><Pencil size={14} /></button>
                    <button style={{ ...s.iconBtn, color: '#D62828' }} onClick={() => handleDelete(b.id)}><Trash2 size={14} /></button>
                  </div>
                </div>

                <div style={s.amountRow}>
                  <span>Spent: <strong style={{ color: isOver ? '#D62828' : '#1C1C1E' }}>{formatCurrency(b.spent)}</strong></span>
                  <span>Limit: <strong>{formatCurrency(b.monthlyLimit)}</strong></span>
                </div>

                <div style={s.progressBg}>
                  <div style={s.progressFill(b.pct)} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={s.warningBadge(isOver, isNear)}>
                    {isOver ? <AlertTriangle size={11} /> : isNear ? <AlertTriangle size={11} /> : <CheckCircle size={11} />}
                    {isOver ? `${b.pct}% — Over budget!` : isNear ? `${b.pct}% — Running low` : `${b.pct}% used`}
                  </div>
                  {!isOver && (
                    <span style={{ fontSize: 12, color: '#6C6C70', fontWeight: 500 }}>
                      {formatCurrency(b.remaining)} left
                    </span>
                  )}
                </div>

                {isOver && (
                  <div style={{ marginTop: 10, fontSize: 12, color: '#D62828', backgroundColor: '#FDE8E8', borderRadius: 8, padding: '8px 10px', fontWeight: 500 }}>
                    Over by {formatCurrency(b.spent - b.monthlyLimit)}. Consider adjusting your spending.
                  </div>
                )}
                {isNear && (
                  <div style={{ marginTop: 10, fontSize: 12, color: '#8A6914', backgroundColor: '#FEF9EC', borderRadius: 8, padding: '8px 10px', fontWeight: 500 }}>
                    You have used {b.pct}% of your {b.category.toLowerCase()} budget this month.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Unbudgeted expenses */}
      {(() => {
        const spentCats = monthTx
          .filter((t) => t.type === 'expense' && !existingCats.includes(t.category as ExpenseCategory))
          .reduce((acc, t) => { acc[t.category] = (acc[t.category] ?? 0) + t.amount; return acc; }, {} as Record<string, number>);
        const entries = Object.entries(spentCats);
        if (entries.length === 0) return null;
        return (
          <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8' }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 12 }}>Unbudgeted Spending</div>
            <p style={{ fontSize: 13, color: '#6C6C70', marginBottom: 16 }}>You have expenses in these categories without a budget set:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {entries.map(([cat, amt]) => (
                <div key={cat} style={{ backgroundColor: '#F5F5F5', borderRadius: 100, padding: '6px 14px', fontSize: 13, fontWeight: 600, color: '#3A3A3C' }}>
                  {cat}: {formatCurrency(amt)}
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Modal */}
      {showModal && (
        <BudgetModal
          budget={editBudget}
          month={selMonth}
          year={selYear}
          existingCats={existingCats}
          onClose={() => { setShowModal(false); setEditBudget(null); }}
          onSave={handleSave}
          onDelete={editBudget ? () => handleDelete(editBudget.id) : undefined}
        />
      )}
    </div>
  );
}
