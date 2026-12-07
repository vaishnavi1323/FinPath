import { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import type { Transaction, TransactionType, ExpenseCategory, IncomeCategory } from '../types';
import { Plus, Pencil, Trash2, Search, X, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';

const EXPENSE_CATS: ExpenseCategory[] = ['Food', 'Travel', 'Education', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Other'];
const INCOME_CATS: IncomeCategory[] = ['Pocket Money', 'Salary', 'Freelance', 'Scholarship', 'Gift', 'Other'];

type FormState = Omit<Transaction, 'id' | 'createdAt'>;

const emptyForm = (): FormState => ({
  type: 'expense',
  amount: 0,
  category: 'Food',
  description: '',
  date: new Date().toISOString().slice(0, 10),
});

const s = {
  page: { fontFamily: 'Manrope, Inter, sans-serif' },
  header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap' as const, gap: 12 },
  h1: { fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' },
  sub: { fontSize: 14, color: '#6C6C70' },
  btnPrimary: { backgroundColor: '#2D6A4F', color: '#fff', border: 'none', borderRadius: 10, padding: '10px 18px', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 },
  filters: { display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' as const },
  searchBox: { flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#fff', border: '1.5px solid #E5E7EB', borderRadius: 10, padding: '8px 12px' },
  searchInput: { flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#1C1C1E', fontFamily: 'inherit', backgroundColor: 'transparent' },
  filterSelect: { padding: '8px 12px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 13, fontWeight: 600, color: '#3A3A3C', backgroundColor: '#fff', cursor: 'pointer', outline: 'none', fontFamily: 'inherit' },
  table: { width: '100%', borderCollapse: 'collapse' as const, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  th: { padding: '12px 16px', textAlign: 'left' as const, fontSize: 11, fontWeight: 700, color: '#6C6C70', textTransform: 'uppercase' as const, letterSpacing: 0.5, borderBottom: '1px solid #F0EDE8', backgroundColor: '#FAFAFA' },
  td: { padding: '14px 16px', fontSize: 14, color: '#1C1C1E', borderBottom: '1px solid #F5F5F5', verticalAlign: 'middle' as const },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: 8, display: 'inline-flex', alignItems: 'center' },
  mobileCard: { backgroundColor: '#fff', borderRadius: 14, padding: '14px 16px', marginBottom: 10, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' },
  // Modal
  overlay: { position: 'fixed' as const, inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 },
  modal: { backgroundColor: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto' as const, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' },
  modalTitle: { fontSize: 20, fontWeight: 800, color: '#1C1C1E', marginBottom: 20 },
  field: { marginBottom: 16 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 },
  input: { width: '100%', padding: '10px 13px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const },
  select: { width: '100%', padding: '10px 13px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const, backgroundColor: '#fff' },
  typeRow: { display: 'flex', gap: 8, marginBottom: 16 },
  typeBtn: (sel: boolean) => ({
    flex: 1, padding: '10px', borderRadius: 10, border: `2px solid ${sel ? '#2D6A4F' : '#E5E7EB'}`,
    backgroundColor: sel ? '#F0F7F4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 700,
    color: sel ? '#2D6A4F' : '#6C6C70', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  }),
  modalActions: { display: 'flex', gap: 10, marginTop: 20 },
  btnDanger: { flex: 1, backgroundColor: '#FDE8E8', color: '#D62828', border: 'none', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer' },
};

function TransactionModal({
  tx, onClose, onSave, onDelete,
}: {
  tx: Transaction | null;
  onClose: () => void;
  onSave: (data: FormState) => void;
  onDelete?: () => void;
}) {
  const isEdit = tx !== null;
  const [form, setForm] = useState<FormState>(
    tx ? { type: tx.type, amount: tx.amount, category: tx.category, description: tx.description, date: tx.date }
      : emptyForm()
  );

  const cats = form.type === 'income' ? INCOME_CATS : EXPENSE_CATS;

  const update = (k: keyof FormState, v: unknown) => {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'type') next.category = v === 'income' ? 'Salary' : 'Food';
      return next;
    });
  };

  const valid = form.amount > 0 && form.description.trim().length > 0;

  return (
    <div style={s.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={s.modal}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={s.modalTitle}>{isEdit ? 'Edit' : 'Add'} Transaction</span>
          <button style={{ ...s.iconBtn, color: '#6C6C70' }} onClick={onClose}><X size={20} /></button>
        </div>

        <div style={s.typeRow}>
          <button style={s.typeBtn(form.type === 'expense')} onClick={() => update('type', 'expense')}>
            <ArrowDownRight size={15} /> Expense
          </button>
          <button style={s.typeBtn(form.type === 'income')} onClick={() => update('type', 'income')}>
            <ArrowUpRight size={15} /> Income
          </button>
        </div>

        <div style={s.field}>
          <label style={s.label}>Amount (₹) *</label>
          <input style={s.input} type="number" min="0" step="1" placeholder="0" value={form.amount || ''} onChange={(e) => update('amount', Number(e.target.value))} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Category</label>
          <select style={s.select} value={form.category} onChange={(e) => update('category', e.target.value)}>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div style={s.field}>
          <label style={s.label}>Description *</label>
          <input style={s.input} placeholder="e.g. Grocery shopping" value={form.description} onChange={(e) => update('description', e.target.value)} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Date</label>
          <input style={s.input} type="date" value={form.date} onChange={(e) => update('date', e.target.value)} />
        </div>

        <div style={s.modalActions}>
          {isEdit && onDelete && (
            <button style={s.btnDanger} onClick={onDelete}>Delete</button>
          )}
          <button
            style={{ ...s.btnPrimary, flex: 2, justifyContent: 'center' }}
            disabled={!valid}
            onClick={() => valid && onSave(form)}
          >
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance();
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | null>(null);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');

  const allCategories = [...new Set(transactions.map((t) => t.category))].sort();

  const filtered = useMemo(() => {
    let tx = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (filterType !== 'all') tx = tx.filter((t) => t.type === filterType);
    if (filterCategory !== 'all') tx = tx.filter((t) => t.category === filterCategory);
    if (filterMonth !== 'all') tx = tx.filter((t) => t.date.slice(0, 7) === filterMonth);
    if (search.trim()) {
      const q = search.toLowerCase();
      tx = tx.filter((t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    return tx;
  }, [transactions, filterType, filterCategory, filterMonth, search]);

  const totalFiltered = filtered.reduce((s, t) => t.type === 'income' ? s + t.amount : s - t.amount, 0);

  const months = [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort().reverse();

  const handleSave = (data: FormState) => {
    if (editTx) {
      updateTransaction({ ...editTx, ...data });
    } else {
      addTransaction(data);
    }
    setShowModal(false);
    setEditTx(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this transaction?')) {
      deleteTransaction(id);
      setShowModal(false);
      setEditTx(null);
    }
  };

  const openAdd = () => { setEditTx(null); setShowModal(true); };
  const openEdit = (tx: Transaction) => { setEditTx(tx); setShowModal(true); };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.h1}>My Transactions</h1>
          <p style={s.sub}>{filtered.length} transaction{filtered.length !== 1 ? 's' : ''} · Net: <strong style={{ color: totalFiltered >= 0 ? '#40916C' : '#D62828' }}>{formatCurrency(Math.abs(totalFiltered))}</strong></p>
        </div>
        <button style={s.btnPrimary} onClick={openAdd}>
          <Plus size={16} /> Add Transaction
        </button>
      </div>

      {/* Filters */}
      <div style={s.filters}>
        <div style={s.searchBox}>
          <Search size={15} color="#6C6C70" />
          <input style={s.searchInput} placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} />
          {search && <button style={{ ...s.iconBtn, color: '#6C6C70' }} onClick={() => setSearch('')}><X size={14} /></button>}
        </div>
        <select style={s.filterSelect} value={filterType} onChange={(e) => setFilterType(e.target.value as 'all' | TransactionType)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select style={s.filterSelect} value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {allCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select style={s.filterSelect} value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
          <option value="all">All Months</option>
          {months.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {/* Desktop table */}
      <div style={{ display: window.innerWidth >= 768 ? 'block' : 'none' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px', color: '#6C6C70', backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8' }}>
            <Filter size={32} style={{ marginBottom: 12, opacity: 0.4 }} />
            <p style={{ fontWeight: 600 }}>No transactions found</p>
            <p style={{ fontSize: 13 }}>Try adjusting your filters or add a new transaction.</p>
          </div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Date</th>
                <th style={s.th}>Description</th>
                <th style={s.th}>Category</th>
                <th style={s.th}>Type</th>
                <th style={{ ...s.th, textAlign: 'right' as const }}>Amount</th>
                <th style={s.th}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} style={{ cursor: 'pointer' }} onClick={() => openEdit(tx)}>
                  <td style={s.td}>{formatDate(tx.date)}</td>
                  <td style={s.td}>{tx.description}</td>
                  <td style={s.td}>
                    <span style={{ backgroundColor: '#F0F7F4', color: '#2D6A4F', borderRadius: 100, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>{tx.category}</span>
                  </td>
                  <td style={s.td}>
                    <span style={{ backgroundColor: tx.type === 'income' ? '#EBF7F2' : '#FDE8E8', color: tx.type === 'income' ? '#40916C' : '#D62828', borderRadius: 100, padding: '3px 10px', fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      {tx.type === 'income' ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {tx.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td style={{ ...s.td, textAlign: 'right', fontWeight: 700, color: tx.type === 'income' ? '#40916C' : '#D62828' }}>
                    {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                  </td>
                  <td style={s.td}>
                    <button style={{ ...s.iconBtn, color: '#6C6C70' }} onClick={(e) => { e.stopPropagation(); openEdit(tx); }}><Pencil size={15} /></button>
                    <button style={{ ...s.iconBtn, color: '#D62828' }} onClick={(e) => { e.stopPropagation(); handleDelete(tx.id); }}><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Mobile cards */}
      <div style={{ display: window.innerWidth < 768 ? 'block' : 'none' }}>
        {filtered.map((tx) => (
          <div key={tx.id} style={s.mobileCard} onClick={() => openEdit(tx)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: tx.type === 'income' ? '#EBF7F2' : '#FDE8E8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {tx.type === 'income' ? <ArrowUpRight size={16} color="#40916C" /> : <ArrowDownRight size={16} color="#D62828" />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1C1C1E', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.description}</div>
                <div style={{ fontSize: 12, color: '#6C6C70' }}>{tx.category} · {formatDate(tx.date)}</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: tx.type === 'income' ? '#40916C' : '#D62828' }}>
                {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 24px', color: '#6C6C70' }}>
            <p style={{ fontWeight: 600 }}>No transactions found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <TransactionModal
          tx={editTx}
          onClose={() => { setShowModal(false); setEditTx(null); }}
          onSave={handleSave}
          onDelete={editTx ? () => handleDelete(editTx.id) : undefined}
        />
      )}
    </div>
  );
}
