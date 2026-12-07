import { useState } from 'react';
import { Calculator, TrendingUp, RefreshCw, PiggyBank, DollarSign, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const P = '#2D6A4F';
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 13px', borderRadius: 10,
  border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E',
  outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', backgroundColor: '#fff',
};
const labelStyle: React.CSSProperties = { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 };
const fieldStyle: React.CSSProperties = { marginBottom: 16 };
const resultBox: React.CSSProperties = { backgroundColor: '#F0F7F4', borderRadius: 12, padding: '16px 20px', marginTop: 20 };
const resultLabel: React.CSSProperties = { fontSize: 12, color: '#6C6C70', fontWeight: 600, marginBottom: 4 };
const resultValue: React.CSSProperties = { fontSize: 24, fontWeight: 800, color: P };
const disclaimer: React.CSSProperties = { fontSize: 11, color: '#8D99AE', marginTop: 12, lineHeight: 1.5, fontStyle: 'italic' };
const calcBtn: React.CSSProperties = { backgroundColor: P, color: '#fff', border: 'none', borderRadius: 10, padding: '11px 20px', fontSize: 14, fontWeight: 700, cursor: 'pointer', width: '100%', marginTop: 4 };

const formatINR = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

// FD Calculator
function FDCalc() {
  const [principal, setPrincipal] = useState('50000');
  const [rate, setRate] = useState('7');
  const [years, setYears] = useState('3');
  const [freq, setFreq] = useState('4'); // quarterly
  const [result, setResult] = useState<{ maturity: number; interest: number } | null>(null);

  const calculate = () => {
    const P = Number(principal), r = Number(rate) / 100, n = Number(freq), t = Number(years);
    const maturity = P * Math.pow(1 + r / n, n * t);
    setResult({ maturity, interest: maturity - P });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Principal amount (₹)</label><input style={inputStyle} type="number" value={principal} onChange={e => setPrincipal(e.target.value)} /></div>
      <div style={fieldStyle}><label style={labelStyle}>Annual interest rate (%)</label><input style={inputStyle} type="number" step="0.1" value={rate} onChange={e => setRate(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Duration (years)</label><input style={inputStyle} type="number" value={years} onChange={e => setYears(e.target.value)} /></div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Compounding</label>
          <select style={inputStyle} value={freq} onChange={e => setFreq(e.target.value)}>
            <option value="1">Annually</option><option value="2">Half-yearly</option>
            <option value="4">Quarterly</option><option value="12">Monthly</option>
          </select>
        </div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 12 }}>
            <div><div style={resultLabel}>Maturity amount</div><div style={resultValue}>{formatINR(result.maturity)}</div></div>
            <div><div style={resultLabel}>Interest earned</div><div style={{ ...resultValue, color: '#40916C' }}>{formatINR(result.interest)}</div></div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ flex: Number(principal) / result.maturity, height: 8, backgroundColor: '#D6EDE4', borderRadius: '4px 0 0 4px' }} />
            <div style={{ flex: result.interest / result.maturity, height: 8, backgroundColor: P, borderRadius: '0 4px 4px 0' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6C6C70', marginTop: 4 }}>
            <span>Principal: {formatINR(Number(principal))}</span><span>Interest: {formatINR(result.interest)}</span>
          </div>
          <p style={disclaimer}>Illustrative calculation based on compound interest formula. Actual FD rates and terms vary by bank. Not financial advice.</p>
        </div>
      )}
    </div>
  );
}

// RD Calculator
function RDCalc() {
  const [monthly, setMonthly] = useState('5000');
  const [rate, setRate] = useState('7');
  const [months, setMonths] = useState('24');
  const [result, setResult] = useState<{ maturity: number; deposits: number; interest: number } | null>(null);

  const calculate = () => {
    const M = Number(monthly), r = Number(rate) / 100 / 12, n = Number(months);
    const maturity = M * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const deposits = M * n;
    setResult({ maturity, deposits, interest: maturity - deposits });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Monthly deposit (₹)</label><input style={inputStyle} type="number" value={monthly} onChange={e => setMonthly(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Annual interest rate (%)</label><input style={inputStyle} type="number" step="0.1" value={rate} onChange={e => setRate(e.target.value)} /></div>
        <div style={fieldStyle}><label style={labelStyle}>Duration (months)</label><input style={inputStyle} type="number" value={months} onChange={e => setMonths(e.target.value)} /></div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div><div style={resultLabel}>Maturity value</div><div style={resultValue}>{formatINR(result.maturity)}</div></div>
            <div><div style={resultLabel}>Total deposits</div><div style={{ ...resultValue, fontSize: 18 }}>{formatINR(result.deposits)}</div></div>
            <div><div style={resultLabel}>Interest earned</div><div style={{ ...resultValue, fontSize: 18, color: '#40916C' }}>{formatINR(result.interest)}</div></div>
          </div>
          <p style={disclaimer}>Illustrative calculation. Actual RD rates vary by bank. Not financial advice.</p>
        </div>
      )}
    </div>
  );
}

// SIP Calculator
function SIPCalc() {
  const [monthly, setMonthly] = useState('5000');
  const [years, setYears] = useState('10');
  const [returnRate, setReturnRate] = useState('12');
  const [result, setResult] = useState<{ invested: number; estimated: number; growth: number; chartData: { year: string; invested: number; value: number }[] } | null>(null);

  const calculate = () => {
    const M = Number(monthly), r = Number(returnRate) / 100 / 12, n = Number(years) * 12;
    const estimated = M * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = M * n;
    const chartData = Array.from({ length: Number(years) }, (_, i) => {
      const months = (i + 1) * 12;
      const val = M * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
      return { year: `Yr ${i + 1}`, invested: M * months, value: Math.round(val) };
    });
    setResult({ invested, estimated, growth: estimated - invested, chartData });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Monthly SIP amount (₹)</label><input style={inputStyle} type="number" value={monthly} onChange={e => setMonthly(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Investment duration (years)</label><input style={inputStyle} type="number" value={years} onChange={e => setYears(e.target.value)} /></div>
        <div style={fieldStyle}><label style={labelStyle}>Expected annual return (%)</label><input style={inputStyle} type="number" step="0.5" value={returnRate} onChange={e => setReturnRate(e.target.value)} /></div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
            <div><div style={resultLabel}>Invested</div><div style={{ ...resultValue, fontSize: 18 }}>{formatINR(result.invested)}</div></div>
            <div><div style={resultLabel}>Est. value</div><div style={resultValue}>{formatINR(result.estimated)}</div></div>
            <div><div style={resultLabel}>Est. growth</div><div style={{ ...resultValue, fontSize: 18, color: '#40916C' }}>{formatINR(result.growth)}</div></div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={result.chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="year" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
              <Tooltip formatter={(v) => formatINR(Number(v))} contentStyle={{ borderRadius: 8, fontSize: 11 }} />
              <Line type="monotone" dataKey="value" stroke={P} strokeWidth={2} dot={false} name="Est. Value" />
              <Line type="monotone" dataKey="invested" stroke="#D6EDE4" strokeWidth={2} dot={false} name="Invested" />
            </LineChart>
          </ResponsiveContainer>
          <p style={disclaimer}>⚠ Market-linked returns are NOT guaranteed. This is an illustrative simulation only. Mutual fund investments are subject to market risks. Past performance does not guarantee future results. This is not financial advice.</p>
        </div>
      )}
    </div>
  );
}

// Inflation Calculator
function InflationCalc() {
  const [amount, setAmount] = useState('10000');
  const [inflationRate, setInflationRate] = useState('6');
  const [years, setYears] = useState('10');
  const [result, setResult] = useState<{ futureValue: number; powerLoss: number; chartData: { year: string; value: number }[] } | null>(null);

  const calculate = () => {
    const A = Number(amount), r = Number(inflationRate) / 100, n = Number(years);
    const futureValue = A * Math.pow(1 + r, n);
    const chartData = Array.from({ length: n }, (_, i) => ({
      year: `Yr ${i + 1}`, value: Math.round(A * Math.pow(1 + r, i + 1))
    }));
    setResult({ futureValue, powerLoss: futureValue - A, chartData });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Current amount (₹)</label><input style={inputStyle} type="number" value={amount} onChange={e => setAmount(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Annual inflation rate (%)</label><input style={inputStyle} type="number" step="0.5" value={inflationRate} onChange={e => setInflationRate(e.target.value)} /></div>
        <div style={fieldStyle}><label style={labelStyle}>Number of years</label><input style={inputStyle} type="number" value={years} onChange={e => setYears(e.target.value)} /></div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <div style={resultLabel}>What {formatINR(Number(amount))} buys today…</div>
              <div style={{ fontSize: 13, color: '#1C1C1E', fontWeight: 600 }}>Today's purchasing power</div>
            </div>
            <div>
              <div style={resultLabel}>…will cost this much in {years} years</div>
              <div style={{ ...resultValue, color: '#D62828' }}>{formatINR(result.futureValue)}</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={result.chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="year" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatINR(Number(v))} contentStyle={{ borderRadius: 8, fontSize: 11 }} />
              <Bar dataKey="value" fill="#F4A261" radius={[3, 3, 0, 0]} name="Future cost" />
            </BarChart>
          </ResponsiveContainer>
          <p style={disclaimer}>Illustrative calculation based on assumed constant inflation rate. Actual inflation varies. Not financial advice.</p>
        </div>
      )}
    </div>
  );
}

// Goal Calculator
function GoalCalc() {
  const [target, setTarget] = useState('100000');
  const [saved, setSaved] = useState('10000');
  const [monthly, setMonthly] = useState('5000');
  const [result, setResult] = useState<{ months: number; years: number; months_rem: number } | null>(null);

  const calculate = () => {
    const remaining = Math.max(0, Number(target) - Number(saved));
    const m = Number(monthly);
    if (m <= 0) return;
    const months = Math.ceil(remaining / m);
    setResult({ months, years: Math.floor(months / 12), months_rem: months % 12 });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Target amount (₹)</label><input style={inputStyle} type="number" value={target} onChange={e => setTarget(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Already saved (₹)</label><input style={inputStyle} type="number" value={saved} onChange={e => setSaved(e.target.value)} /></div>
        <div style={fieldStyle}><label style={labelStyle}>Monthly saving (₹)</label><input style={inputStyle} type="number" value={monthly} onChange={e => setMonthly(e.target.value)} /></div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={resultLabel}>Estimated time to reach your goal</div>
          <div style={resultValue}>{result.years > 0 ? `${result.years}y ` : ''}{result.months_rem > 0 ? `${result.months_rem}m` : result.years > 0 ? '' : `${result.months} months`}</div>
          <div style={{ fontSize: 13, color: '#6C6C70', marginTop: 8 }}>
            Remaining to save: {formatINR(Math.max(0, Number(target) - Number(saved)))} at {formatINR(Number(monthly))}/month
          </div>
          <p style={disclaimer}>Simple linear calculation. Does not account for interest or inflation.</p>
        </div>
      )}
    </div>
  );
}

// Budget Calculator
function BudgetCalc() {
  const [income, setIncome] = useState('45000');
  const [expenses, setExpenses] = useState('23000');
  const [savings, setSavings] = useState('5000');
  const [result, setResult] = useState<{ remaining: number; expPct: number; savPct: number } | null>(null);

  const calculate = () => {
    const I = Number(income), E = Number(expenses), S = Number(savings);
    setResult({ remaining: I - E - S, expPct: I > 0 ? Math.round((E / I) * 100) : 0, savPct: I > 0 ? Math.round((S / I) * 100) : 0 });
  };

  return (
    <div>
      <div style={fieldStyle}><label style={labelStyle}>Monthly income (₹)</label><input style={inputStyle} type="number" value={income} onChange={e => setIncome(e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={fieldStyle}><label style={labelStyle}>Monthly expenses (₹)</label><input style={inputStyle} type="number" value={expenses} onChange={e => setExpenses(e.target.value)} /></div>
        <div style={fieldStyle}><label style={labelStyle}>Planned savings (₹)</label><input style={inputStyle} type="number" value={savings} onChange={e => setSavings(e.target.value)} /></div>
      </div>
      <button style={calcBtn} onClick={calculate}>Calculate</button>
      {result && (
        <div style={resultBox}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
            <div><div style={resultLabel}>Expenses</div><div style={{ ...resultValue, fontSize: 18, color: '#D62828' }}>{result.expPct}%</div></div>
            <div><div style={resultLabel}>Savings</div><div style={{ ...resultValue, fontSize: 18, color: '#40916C' }}>{result.savPct}%</div></div>
            <div><div style={resultLabel}>Remaining</div><div style={{ ...resultValue, fontSize: 18, color: result.remaining >= 0 ? P : '#D62828' }}>{formatINR(result.remaining)}</div></div>
          </div>
          {result.remaining < 0 && (
            <div style={{ backgroundColor: '#FDE8E8', borderRadius: 8, padding: '10px 12px', fontSize: 13, color: '#D62828', fontWeight: 500 }}>
              Your expenses and savings exceed your income by {formatINR(Math.abs(result.remaining))}. Consider reviewing your budget.
            </div>
          )}
          {result.remaining >= 0 && result.savPct < 20 && (
            <div style={{ backgroundColor: '#FEF9EC', borderRadius: 8, padding: '10px 12px', fontSize: 13, color: '#8A6914', fontWeight: 500 }}>
              Financial experts often suggest saving at least 20% of income. You are currently at {result.savPct}%.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const CALCS = [
  { id: 'fd', icon: DollarSign, label: 'FD Calculator', desc: 'Fixed Deposit maturity value', component: FDCalc },
  { id: 'rd', icon: RefreshCw, label: 'RD Calculator', desc: 'Recurring Deposit maturity', component: RDCalc },
  { id: 'sip', icon: TrendingUp, label: 'SIP Simulator', desc: 'Mutual fund growth (illustrative)', component: SIPCalc },
  { id: 'inflation', icon: Calculator, label: 'Inflation Calculator', desc: 'Future cost of today\'s money', component: InflationCalc },
  { id: 'budget', icon: PiggyBank, label: 'Budget Calculator', desc: 'Income vs expenses breakdown', component: BudgetCalc },
  { id: 'goal', icon: Target, label: 'Goal Calculator', desc: 'Time to reach a savings goal', component: GoalCalc },
];

export default function CalculatorsPage() {
  const [active, setActive] = useState('fd');
  const ActiveCalc = CALCS.find(c => c.id === active)?.component ?? FDCalc;

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>Financial Calculators</h1>
        <p style={{ fontSize: 14, color: '#6C6C70' }}>Interactive tools to explore financial scenarios. All calculations are illustrative only.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20, alignItems: 'start' }}>
        {/* Sidebar list */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 12, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          {CALCS.map(c => (
            <button key={c.id} onClick={() => setActive(c.id)} style={{
              width: '100%', textAlign: 'left', padding: '12px 14px', borderRadius: 10,
              border: 'none', cursor: 'pointer', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 10,
              backgroundColor: active === c.id ? '#F0F7F4' : 'transparent',
              color: active === c.id ? P : '#3A3A3C',
            }}>
              <c.icon size={16} color={active === c.id ? P : '#6C6C70'} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{c.label}</div>
                <div style={{ fontSize: 11, color: '#6C6C70', marginTop: 1 }}>{c.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Calculator panel */}
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '24px 28px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: 20 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1C1C1E', marginBottom: 4 }}>
              {CALCS.find(c => c.id === active)?.label}
            </h2>
            <p style={{ fontSize: 13, color: '#6C6C70' }}>{CALCS.find(c => c.id === active)?.desc}</p>
          </div>
          <ActiveCalc />
        </div>
      </div>
    </div>
  );
}
