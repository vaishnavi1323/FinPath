import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/helpers';
import type { Goal } from '../types';
import { Plus, Target, Pencil, Trash2, X, Calendar, TrendingUp } from 'lucide-react';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 13px', borderRadius: 10,
  border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E',
  outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', backgroundColor: '#fff',
};
const labelStyle: React.CSSProperties = { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 };
const P = '#2D6A4F';

function GoalModal({ goal, onClose, onSave, onDelete }: {
  goal: Goal | null; onClose: () => void;
  onSave: (data: Omit<Goal, 'id' | 'createdAt'>) => void;
  onDelete?: () => void;
}) {
  const isEdit = goal !== null;
  const [title, setTitle] = useState(goal?.title ?? '');
  const [target, setTarget] = useState(goal?.targetAmount?.toString() ?? '');
  const [current, setCurrent] = useState(goal?.currentAmount?.toString() ?? '0');
  const [date, setDate] = useState(goal?.targetDate ?? '');
  const [monthly, setMonthly] = useState(goal?.monthlyContribution?.toString() ?? '');

  const valid = title.trim() && Number(target) > 0;

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 460, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#1C1C1E' }}>{isEdit ? 'Edit Goal' : 'New Goal'}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6C6C70' }}><X size={20} /></button>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Goal title *</label>
          <input style={inputStyle} placeholder="e.g. Emergency Fund" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Target amount (₹) *</label>
            <input style={inputStyle} type="number" min="1" placeholder="100000" value={target} onChange={e => setTarget(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Saved so far (₹)</label>
            <input style={inputStyle} type="number" min="0" placeholder="0" value={current} onChange={e => setCurrent(e.target.value)} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          <div>
            <label style={labelStyle}>Target date</label>
            <input style={inputStyle} type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Monthly contribution (₹)</label>
            <input style={inputStyle} type="number" min="0" placeholder="optional" value={monthly} onChange={e => setMonthly(e.target.value)} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {isEdit && onDelete && (
            <button onClick={onDelete} style={{ flex: 1, backgroundColor: '#FDE8E8', color: '#D62828', border: 'none', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Delete</button>
          )}
          <button disabled={!valid} onClick={() => valid && onSave({ title, targetAmount: Number(target), currentAmount: Number(current) || 0, targetDate: date, monthlyContribution: monthly ? Number(monthly) : undefined })}
            style={{ flex: 2, backgroundColor: P, color: '#fff', border: 'none', borderRadius: 10, padding: '12px', fontSize: 14, fontWeight: 700, cursor: 'pointer', opacity: valid ? 1 : 0.5 }}>
            {isEdit ? 'Save Changes' : 'Create Goal'}
          </button>
        </div>
      </div>
    </div>
  );
}

function GoalCard({ goal, onEdit, onDelete }: { goal: Goal; onEdit: () => void; onDelete: () => void }) {
  const pct = Math.min(100, goal.targetAmount > 0 ? Math.round((goal.currentAmount / goal.targetAmount) * 100) : 0);
  const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
  const monthsLeft = goal.monthlyContribution && goal.monthlyContribution > 0
    ? Math.ceil(remaining / goal.monthlyContribution) : null;
  const [nowMs] = useState(() => Date.now());
  const daysLeft = goal.targetDate ? Math.ceil((new Date(goal.targetDate).getTime() - nowMs) / 86400000) : null;

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '24px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: '#F0F7F4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Target size={20} color={P} />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#1C1C1E' }}>{goal.title}</div>
            {goal.targetDate && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#6C6C70', marginTop: 2 }}>
                <Calendar size={11} />
                {new Date(goal.targetDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                {daysLeft !== null && daysLeft > 0 && <span style={{ color: daysLeft < 90 ? '#D62828' : '#6C6C70' }}>· {daysLeft}d left</span>}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button onClick={onEdit} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 8, color: '#6C6C70' }}><Pencil size={15} /></button>
          <button onClick={onDelete} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 8, color: '#D62828' }}><Trash2 size={15} /></button>
        </div>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: P }}>{formatCurrency(goal.currentAmount)}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#6C6C70' }}>of {formatCurrency(goal.targetAmount)}</span>
        </div>
        <div style={{ height: 8, backgroundColor: '#F0EDE8', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ height: 8, backgroundColor: pct >= 100 ? '#40916C' : P, borderRadius: 4, width: `${pct}%`, transition: 'width 0.5s ease' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <span style={{ fontSize: 12, color: '#6C6C70' }}>{pct}% complete</span>
          <span style={{ fontSize: 12, color: '#6C6C70' }}>{formatCurrency(remaining)} remaining</span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {goal.monthlyContribution && (
          <div style={{ backgroundColor: '#F0F7F4', borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: P, display: 'flex', alignItems: 'center', gap: 4 }}>
            <TrendingUp size={11} /> ₹{goal.monthlyContribution.toLocaleString('en-IN')}/mo
          </div>
        )}
        {monthsLeft !== null && monthsLeft > 0 && (
          <div style={{ backgroundColor: '#F0EDE8', borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: '#6C6C70' }}>
            ~{monthsLeft} months to go
          </div>
        )}
        {pct >= 100 && (
          <div style={{ backgroundColor: '#EBF7F2', borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: '#40916C' }}>
            🎉 Goal reached!
          </div>
        )}
      </div>
    </div>
  );
}

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal } = useFinance();
  const [showModal, setShowModal] = useState(false);
  const [editGoal, setEditGoal] = useState<Goal | null>(null);

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);

  const handleSave = (data: Omit<Goal, 'id' | 'createdAt'>) => {
    if (editGoal) {
      updateGoal({ ...editGoal, ...data });
    } else {
      addGoal(data);
    }
    setShowModal(false); setEditGoal(null);
  };
  const handleDelete = (id: string) => {
    if (confirm('Delete this goal?')) { deleteGoal(id); setShowModal(false); setEditGoal(null); }
  };

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>Savings Goals</h1>
          <p style={{ fontSize: 14, color: '#6C6C70' }}>{goals.length} goal{goals.length !== 1 ? 's' : ''} · Total saved: {formatCurrency(totalSaved)}</p>
        </div>
        <button onClick={() => { setEditGoal(null); setShowModal(true); }}
          style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 18px', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Plus size={16} /> New Goal
        </button>
      </div>

      {/* Summary */}
      {goals.length > 0 && (
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', marginBottom: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16 }}>
          {[
            { label: 'Total goals', value: String(goals.length), color: '#1C1C1E' },
            { label: 'Total saved', value: formatCurrency(totalSaved), color: P },
            { label: 'Total target', value: formatCurrency(totalTarget), color: '#6C6C70' },
            { label: 'Overall progress', value: `${totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0}%`, color: '#40916C' },
          ].map(item => (
            <div key={item.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: item.color, marginBottom: 2 }}>{item.value}</div>
              <div style={{ fontSize: 12, color: '#6C6C70' }}>{item.label}</div>
            </div>
          ))}
        </div>
      )}

      {goals.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px', backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#F0F7F4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Target size={28} color={P} />
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>No savings goals yet</h3>
          <p style={{ fontSize: 14, color: '#6C6C70', marginBottom: 20 }}>Set a goal to start tracking your progress toward something important.</p>
          <button onClick={() => setShowModal(true)}
            style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            Create your first goal
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
          {goals.map(goal => (
            <GoalCard key={goal.id} goal={goal}
              onEdit={() => { setEditGoal(goal); setShowModal(true); }}
              onDelete={() => handleDelete(goal.id)} />
          ))}
        </div>
      )}

      {showModal && (
        <GoalModal goal={editGoal} onClose={() => { setShowModal(false); setEditGoal(null); }}
          onSave={handleSave} onDelete={editGoal ? () => handleDelete(editGoal.id) : undefined} />
      )}
    </div>
  );
}
