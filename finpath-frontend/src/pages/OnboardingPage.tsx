import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import { generateId, INDIAN_STATES } from '../utils/helpers';
import type { LifeStage, UserProfile } from '../types';
import { GraduationCap, Briefcase, Users, Store, ArrowRight, ArrowLeft, Leaf, Check } from 'lucide-react';

const LIFE_STAGES = [
  { id: 'student' as LifeStage, icon: GraduationCap, label: 'Student', desc: 'Managing pocket money, scholarships, education expenses' },
  { id: 'first_job' as LifeStage, icon: Briefcase, label: 'First Job', desc: 'Salary planning, savings, tax basics, emergency fund' },
  { id: 'family' as LifeStage, icon: Users, label: 'Family', desc: 'Household budgeting, goals, children\'s education savings' },
  { id: 'self_employed' as LifeStage, icon: Store, label: 'Self-Employed', desc: 'Irregular income, business vs personal expenses' },
];

const GOAL_OPTIONS = [
  'Emergency savings', 'Education', 'Laptop / Device', 'Travel',
  'Family', 'Starting savings', 'Buy a home', 'Retirement', 'Other',
];

const AGE_RANGES = ['Under 18', '18-21', '22-27', '28-35', '36-45', '46-60', '60+'];
const INCOME_FREQ = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'irregular', label: 'Irregular' },
];

type Step = 1 | 2 | 3 | 4;

interface FormData {
  lifeStage: LifeStage | null;
  name: string;
  ageRange: string;
  state: string;
  monthlyIncome: string;
  incomeFrequency: 'monthly' | 'weekly' | 'irregular';
  monthlySavingsTarget: string;
  selectedGoals: string[];
}

const s = {
  page: { minHeight: '100vh', backgroundColor: '#FAF8F5', fontFamily: 'Manrope, Inter, sans-serif', display: 'flex', flexDirection: 'column' as const },
  nav: { backgroundColor: '#fff', borderBottom: '1px solid #F0EDE8', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center' },
  logo: { display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', border: 'none', background: 'none' },
  logoIcon: { width: 28, height: 28, borderRadius: 7, backgroundColor: '#2D6A4F', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, maxWidth: 640, margin: '0 auto', width: '100%', padding: '40px 24px' },
  progress: { display: 'flex', gap: 8, marginBottom: 40 },
  progressBar: (active: boolean, done: boolean) => ({
    flex: 1, height: 4, borderRadius: 2,
    backgroundColor: done ? '#2D6A4F' : active ? '#74C69D' : '#E5E7EB',
    transition: 'background-color 0.3s',
  }),
  stepLabel: { fontSize: 13, color: '#6C6C70', marginBottom: 4, fontWeight: 500 },
  h2: { fontSize: 28, fontWeight: 800, color: '#1C1C1E', marginBottom: 8, letterSpacing: '-0.5px' },
  sub: { fontSize: 15, color: '#6C6C70', marginBottom: 32, lineHeight: 1.6 },
  stageGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 },
  stageCard: (selected: boolean) => ({
    padding: '20px', borderRadius: 16, border: `2px solid ${selected ? '#2D6A4F' : '#E5E7EB'}`,
    backgroundColor: selected ? '#F0F7F4' : '#fff', cursor: 'pointer',
    transition: 'all 0.15s', textAlign: 'left' as const,
  }),
  stageIcon: (selected: boolean) => ({
    width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
    backgroundColor: selected ? '#D6EDE4' : '#F5F5F5', marginBottom: 10,
  }),
  stageLabel: (selected: boolean) => ({ fontSize: 15, fontWeight: 700, color: selected ? '#2D6A4F' : '#1C1C1E', marginBottom: 4 }),
  stageDesc: { fontSize: 12, color: '#6C6C70', lineHeight: 1.5 },
  field: { marginBottom: 20 },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 },
  input: { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const, backgroundColor: '#fff' },
  select: { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const, backgroundColor: '#fff', appearance: 'none' as const },
  freqRow: { display: 'flex', gap: 8 },
  freqBtn: (sel: boolean) => ({
    flex: 1, padding: '10px 8px', borderRadius: 10, border: `2px solid ${sel ? '#2D6A4F' : '#E5E7EB'}`,
    backgroundColor: sel ? '#F0F7F4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600,
    color: sel ? '#2D6A4F' : '#6C6C70', transition: 'all 0.15s',
  }),
  goalGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 },
  goalChip: (sel: boolean) => ({
    padding: '12px 16px', borderRadius: 12, border: `2px solid ${sel ? '#2D6A4F' : '#E5E7EB'}`,
    backgroundColor: sel ? '#F0F7F4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600,
    color: sel ? '#2D6A4F' : '#3A3A3C', display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.15s',
  }),
  actions: { display: 'flex', gap: 12, marginTop: 32 },
  btnPrimary: { flex: 1, backgroundColor: '#2D6A4F', color: '#fff', border: 'none', borderRadius: 12, padding: '14px 24px', fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  btnSecondary: { backgroundColor: 'transparent', color: '#6C6C70', border: '1.5px solid #E5E7EB', borderRadius: 12, padding: '14px 20px', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 },
};

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { setUser } = useFinance();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>({
    lifeStage: null, name: '', ageRange: '22-27', state: 'Maharashtra',
    monthlyIncome: '', incomeFrequency: 'monthly', monthlySavingsTarget: '', selectedGoals: [],
  });

  const update = (key: keyof FormData, val: unknown) => setForm((f) => ({ ...f, [key]: val }));

  const toggleGoal = (g: string) =>
    update('selectedGoals', form.selectedGoals.includes(g) ? form.selectedGoals.filter((x) => x !== g) : [...form.selectedGoals, g]);

  const canNext = () => {
    if (step === 1) return form.lifeStage !== null;
    if (step === 2) return form.monthlyIncome !== '' && Number(form.monthlyIncome) >= 0;
    if (step === 3) return form.selectedGoals.length > 0;
    return true;
  };

  const handleFinish = () => {
    const profile: UserProfile = {
      id: generateId(),
      name: form.name || 'FinPath User',
      lifeStage: form.lifeStage!,
      ageRange: form.ageRange,
      state: form.state,
      monthlyIncome: Number(form.monthlyIncome) || 0,
      incomeFrequency: form.incomeFrequency,
      goals: form.selectedGoals,
      monthlySavingsTarget: form.monthlySavingsTarget ? Number(form.monthlySavingsTarget) : undefined,
      createdAt: new Date().toISOString(),
    };
    setUser(profile);
    navigate('/app/dashboard');
  };

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <button style={s.logo} onClick={() => navigate('/')}>
          <div style={s.logoIcon}><Leaf size={14} color="#fff" /></div>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2D6A4F' }}>FinPath</span>
        </button>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#6C6C70' }}>Step {step} of 3</span>
      </nav>

      <div style={s.content}>
        {/* Progress */}
        <div style={s.progress}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={s.progressBar(step === n, step > n)} />
          ))}
        </div>

        {/* Step 1: Life Stage */}
        {step === 1 && (
          <>
            <p style={s.stepLabel}>Step 1 of 3</p>
            <h2 style={s.h2}>What's your financial stage?</h2>
            <p style={s.sub}>This helps us personalise your dashboard, suggestions and insights.</p>
            <div style={s.stageGrid}>
              {LIFE_STAGES.map(({ id, icon: Icon, label, desc }) => (
                <button key={id} style={s.stageCard(form.lifeStage === id)} onClick={() => update('lifeStage', id)}>
                  <div style={s.stageIcon(form.lifeStage === id)}>
                    <Icon size={20} color={form.lifeStage === id ? '#2D6A4F' : '#6C6C70'} />
                  </div>
                  <div style={s.stageLabel(form.lifeStage === id)}>{label}</div>
                  <div style={s.stageDesc}>{desc}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Step 2: Profile */}
        {step === 2 && (
          <>
            <p style={s.stepLabel}>Step 2 of 3</p>
            <h2 style={s.h2}>Tell us a bit about yourself</h2>
            <p style={s.sub}>All fields except income are optional. We never collect bank details or government IDs.</p>

            <div style={s.field}>
              <label style={s.label}>Your name (optional)</label>
              <input style={s.input} placeholder="e.g. Priya" value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div>
                <label style={s.label}>Age range</label>
                <select style={s.select} value={form.ageRange} onChange={(e) => update('ageRange', e.target.value)}>
                  {AGE_RANGES.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label style={s.label}>State</label>
                <select style={s.select} value={form.state} onChange={(e) => update('state', e.target.value)}>
                  {INDIAN_STATES.map((st) => <option key={st}>{st}</option>)}
                </select>
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Monthly income / allowance (₹) *</label>
              <input style={s.input} type="number" placeholder="e.g. 45000" min="0" value={form.monthlyIncome} onChange={(e) => update('monthlyIncome', e.target.value)} />
            </div>
            <div style={s.field}>
              <label style={s.label}>Income frequency</label>
              <div style={s.freqRow}>
                {INCOME_FREQ.map(({ id, label }) => (
                  <button key={id} style={s.freqBtn(form.incomeFrequency === id)} onClick={() => update('incomeFrequency', id)}>{label}</button>
                ))}
              </div>
            </div>
            <div style={s.field}>
              <label style={s.label}>Monthly savings target (₹) — optional</label>
              <input style={s.input} type="number" placeholder="e.g. 5000" min="0" value={form.monthlySavingsTarget} onChange={(e) => update('monthlySavingsTarget', e.target.value)} />
            </div>
          </>
        )}

        {/* Step 3: Goals */}
        {step === 3 && (
          <>
            <p style={s.stepLabel}>Step 3 of 3</p>
            <h2 style={s.h2}>What are you saving for?</h2>
            <p style={s.sub}>Select all that apply. This helps us show relevant schemes, tips and calculators.</p>
            <div style={s.goalGrid}>
              {GOAL_OPTIONS.map((g) => {
                const sel = form.selectedGoals.includes(g);
                return (
                  <button key={g} style={s.goalChip(sel)} onClick={() => toggleGoal(g)}>
                    {sel && <Check size={14} />}
                    {g}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Actions */}
        <div style={s.actions}>
          {step > 1 && (
            <button style={s.btnSecondary} onClick={() => setStep((s) => (s - 1) as Step)}>
              <ArrowLeft size={16} /> Back
            </button>
          )}
          {step < 3 ? (
            <button
              style={{ ...s.btnPrimary, opacity: canNext() ? 1 : 0.5 }}
              disabled={!canNext()}
              onClick={() => setStep((s) => (s + 1) as Step)}
            >
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button
              style={{ ...s.btnPrimary, opacity: canNext() ? 1 : 0.5 }}
              disabled={!canNext()}
              onClick={handleFinish}
            >
              Go to my Dashboard <ArrowRight size={16} />
            </button>
          )}
        </div>

        {step === 2 && (
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 12, color: '#8D99AE' }}>
            FinPath never collects Aadhaar, PAN, or bank credentials.
          </p>
        )}
      </div>
    </div>
  );
}
