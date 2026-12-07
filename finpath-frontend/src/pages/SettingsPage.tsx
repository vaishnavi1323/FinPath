import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { INDIAN_STATES, generateId } from '../utils/helpers';
import type { LifeStage, UserProfile } from '../types';
import { Shield, RotateCcw, Save, CheckCircle, AlertTriangle, Download } from 'lucide-react';

const P = '#2D6A4F';

const LIFE_STAGES: { id: LifeStage; label: string }[] = [
  { id: 'student', label: 'Student' },
  { id: 'first_job', label: 'First Job / Young Adult' },
  { id: 'family', label: 'Family' },
  { id: 'self_employed', label: 'Self-Employed' },
];

const AGE_RANGES = ['Under 18', '18-21', '22-27', '28-35', '36-45', '46-60', '60+'];

export default function SettingsPage() {
  const { user, setUser, resetDemo, transactions, budgets, goals } = useFinance();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? 'Demo User');
  const [lifeStage, setLifeStage] = useState<LifeStage>(user?.lifeStage ?? 'first_job');
  const [ageRange, setAgeRange] = useState(user?.ageRange ?? '22-27');
  const [state, setState] = useState(user?.state ?? 'Maharashtra');
  const [monthlyIncome, setMonthlyIncome] = useState(String(user?.monthlyIncome ?? 45000));
  const [incomeFrequency, setIncomeFrequency] = useState<'monthly' | 'weekly' | 'irregular'>(
    user?.incomeFrequency ?? 'monthly'
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      id: user?.id ?? generateId(),
      name: name.trim() || 'FinPath User',
      lifeStage,
      ageRange,
      state,
      monthlyIncome: Math.max(0, Number(monthlyIncome) || 0),
      incomeFrequency,
      goals: user?.goals ?? ['Emergency savings'],
      monthlySavingsTarget: user?.monthlySavingsTarget,
      createdAt: user?.createdAt ?? new Date().toISOString(),
    };
    setUser(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    if (confirm('Reset all transactions, budgets, goals, and profile back to initial demo data?')) {
      resetDemo();
      navigate('/app/dashboard');
    }
  };

  const handleExport = () => {
    const data = { user, transactions, budgets, goals, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finpath-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 13px',
    borderRadius: 10,
    border: '1.5px solid #E5E7EB',
    fontSize: 14,
    color: '#1C1C1E',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    backgroundColor: '#fff',
  };
  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 13,
    fontWeight: 600,
    color: '#3A3A3C',
    marginBottom: 6,
  };

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif', maxWidth: 820 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>
          Settings & Privacy
        </h1>
        <p style={{ fontSize: 14, color: '#6C6C70' }}>
          Manage your life stage profile, demo data, and review FinPath's privacy commitments
        </p>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: 20 }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1C1E', marginBottom: 16 }}>Your FinPath Profile</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Display Name</label>
            <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div>
            <label style={labelStyle}>Life Stage</label>
            <select style={inputStyle} value={lifeStage} onChange={(e) => setLifeStage(e.target.value as LifeStage)}>
              {LIFE_STAGES.map((ls) => (
                <option key={ls.id} value={ls.id}>{ls.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Age Range</label>
            <select style={inputStyle} value={ageRange} onChange={(e) => setAgeRange(e.target.value)}>
              {AGE_RANGES.map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>State / UT</label>
            <select style={inputStyle} value={state} onChange={(e) => setState(e.target.value)}>
              {INDIAN_STATES.map((st) => <option key={st}>{st}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Monthly Income / Allowance (₹)</label>
            <input style={inputStyle} type="number" min="0" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Income Frequency</label>
            <select style={inputStyle} value={incomeFrequency} onChange={(e) => setIncomeFrequency(e.target.value as 'monthly' | 'weekly' | 'irregular')}>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
              <option value="irregular">Irregular</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="submit"
            style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 20px', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Save size={15} /> Save Profile
          </button>
          {saved && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600, color: '#40916C' }}>
              <CheckCircle size={15} /> Profile updated
            </span>
          )}
        </div>
      </form>

      {/* Data Controls */}
      <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', marginBottom: 20 }}>
        <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>Data & Demo Controls</h2>
        <p style={{ fontSize: 13, color: '#6C6C70', marginBottom: 16, lineHeight: 1.6 }}>
          Your entries are saved locally in your browser (`localStorage`). You can export a JSON copy anytime or reset back to the default demo dataset.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            onClick={handleExport}
            style={{ backgroundColor: '#F0F7F4', color: P, border: `1.5px solid ${P}`, borderRadius: 10, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Download size={14} /> Export My Data (JSON)
          </button>
          <button
            onClick={handleReset}
            style={{ backgroundColor: '#FDE8E8', color: '#D62828', border: 'none', borderRadius: 10, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <RotateCcw size={14} /> Reset Demo Data
          </button>
          <button
            onClick={() => navigate('/onboarding')}
            style={{ backgroundColor: '#FAF8F5', color: '#3A3A3C', border: '1.5px solid #E5E7EB', borderRadius: 10, padding: '9px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
          >
            Re-run Onboarding Wizard
          </button>
        </div>
      </div>

      {/* Privacy & Disclaimer */}
      <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Shield size={18} color={P} />
          <h2 style={{ fontSize: 17, fontWeight: 700, color: '#1C1C1E' }}>Privacy Policy & Disclaimer</h2>
        </div>
        <ul style={{ margin: '0 0 16px', paddingLeft: 18, fontSize: 13, color: '#3A3A3C', lineHeight: 1.8 }}>
          <li><strong>No sensitive identifiers:</strong> FinPath never requests bank account passwords, UPI PINs, Aadhaar numbers, PAN numbers, or card details.</li>
          <li><strong>No live bank syncing in MVP:</strong> All numbers come from your manual entries or clearly labeled demo data.</li>
          <li><strong>Educational purpose only:</strong> FinPath is not a SEBI-registered investment advisor or financial planner.</li>
          <li><strong>Illustrative calculators:</strong> FD, RD, SIP, and inflation projections rely on user-entered assumptions and do not guarantee market returns.</li>
        </ul>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, backgroundColor: '#FBF6EC', borderRadius: 10, padding: '12px 14px', fontSize: 12, color: '#8A6914', lineHeight: 1.6 }}>
          <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>Government scheme eligibility checks are indicative only. Always verify official criteria and deadlines directly on myscheme.gov.in, scholarships.gov.in, or india.gov.in.</span>
        </div>
      </div>
    </div>
  );
}
