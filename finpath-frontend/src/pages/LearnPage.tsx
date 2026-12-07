import { useState } from 'react';
import { BookOpen, ChevronRight, CheckCircle, Circle, Award, Clock, ChevronUp } from 'lucide-react';

const P = '#2D6A4F';

interface Quiz {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Topic {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate';
  readTime: string;
  content: string[];
  keyPoints: string[];
  quiz: Quiz[];
}

const TOPICS: Topic[] = [
  {
    id: 'budgeting', title: 'Budgeting Basics', category: 'Foundations', difficulty: 'Beginner', readTime: '4 min',
    content: [
      'A budget is a plan for your money. It helps you decide in advance how to spend and save your income.',
      'The 50/30/20 rule is a simple starting point: allocate 50% of income to needs (rent, food, bills), 30% to wants (entertainment, dining out) and 20% to savings and debt repayment.',
      'Start by tracking your income and all expenses for one month. This shows where your money actually goes versus where you think it goes.',
      'Zero-based budgeting means every rupee has a job. Income minus all expenses and savings equals zero — nothing is left unplanned.',
    ],
    keyPoints: ['Budget = plan for your money', '50/30/20 rule is a popular framework', 'Track spending before budgeting', 'Review and adjust monthly'],
    quiz: [
      { question: 'In the 50/30/20 rule, what percentage goes to savings?', options: ['10%', '20%', '30%', '50%'], correct: 1, explanation: '20% is allocated to savings and debt repayment in the 50/30/20 budgeting rule.' },
      { question: 'What is the first step to creating a budget?', options: ['Open a savings account', 'Track your income and expenses', 'Cut all discretionary spending', 'Apply for a credit card'], correct: 1, explanation: 'Understanding where your money currently goes is the essential first step before creating a budget.' },
    ],
  },
  {
    id: 'emergency-fund', title: 'Emergency Fund', category: 'Savings', difficulty: 'Beginner', readTime: '3 min',
    content: [
      'An emergency fund is money set aside for unexpected expenses — job loss, medical emergencies, urgent repairs — so you do not have to take on debt.',
      'Most financial educators suggest saving 3–6 months of essential expenses. If your income is irregular, aim for 6–12 months.',
      'Keep your emergency fund in a liquid, safe account — a high-interest savings account or liquid mutual fund. Do not invest it in stocks.',
      'Start small. Even ₹10,000 is better than nothing. Build it gradually with regular contributions until you reach your target.',
    ],
    keyPoints: ['3–6 months of expenses is the typical target', 'Keep it liquid and accessible', 'Do not invest it in market-linked products', 'Replenish it after using it'],
    quiz: [
      { question: 'Where should you keep an emergency fund?', options: ['Stock market', 'Fixed deposit or savings account', 'Real estate', 'Cryptocurrency'], correct: 1, explanation: 'An emergency fund should be kept in liquid, stable instruments like savings accounts or liquid funds — not market-linked investments.' },
      { question: 'How many months of expenses is typically recommended for an emergency fund?', options: ['1 month', '2 months', '3–6 months', '10+ months'], correct: 2, explanation: '3–6 months of essential expenses is the widely recommended target, though those with irregular income may need more.' },
    ],
  },
  {
    id: 'compound-interest', title: 'Compound Interest', category: 'Foundations', difficulty: 'Beginner', readTime: '5 min',
    content: [
      'Compound interest is interest earned on both your original money and on the interest already earned. It is often called "interest on interest".',
      'Simple interest is calculated only on the principal. Compound interest grows faster because each period you earn interest on a larger amount.',
      'Example: ₹10,000 at 10% simple interest for 10 years = ₹20,000. At 10% compound interest = ₹25,937. The difference is compounding.',
      'Time is the key ingredient. The earlier you start saving or investing, the more powerful compounding becomes. This is why starting young matters enormously.',
      'Compounding also works against you with debt — credit card interest compounds quickly if you do not pay the full balance.',
    ],
    keyPoints: ['Interest on interest = exponential growth', 'Time is the most powerful factor', 'Starting early beats starting with more money', 'Compounding also applies to debt'],
    quiz: [
      { question: 'What is compound interest?', options: ['Interest on the principal only', 'Interest on principal plus previously earned interest', 'A fixed monthly payment', 'A bank fee'], correct: 1, explanation: 'Compound interest is calculated on the principal amount AND the interest already accumulated — leading to exponential growth.' },
      { question: 'Which factor has the biggest impact on compound interest growth?', options: ['The bank you choose', 'Time', 'The currency', 'The account type'], correct: 1, explanation: 'Time is the most powerful factor in compound interest. The longer money is invested, the more it compounds.' },
    ],
  },
  {
    id: 'inflation', title: 'Understanding Inflation', category: 'Foundations', difficulty: 'Beginner', readTime: '4 min',
    content: [
      'Inflation is the general rise in prices over time. When inflation is 6%, something that costs ₹100 today will cost ₹106 next year.',
      'Inflation reduces purchasing power — your money buys less over time if it does not grow at least as fast as inflation.',
      'India\'s inflation is measured through the Consumer Price Index (CPI) and Wholesale Price Index (WPI). The Reserve Bank of India targets CPI inflation at 4% (with ±2% tolerance).',
      'Keeping money only in a savings account paying 3–4% when inflation is 6% means you are losing purchasing power. This is called a negative real return.',
      'Understanding inflation helps you choose savings and investment options that at least keep pace with it.',
    ],
    keyPoints: ['Inflation = rising prices over time', 'Reduces purchasing power', 'RBI targets ~4% CPI inflation', 'Returns below inflation = real loss'],
    quiz: [
      { question: 'If inflation is 6% and your savings earn 4%, what happens to your purchasing power?', options: ['It increases', 'It stays the same', 'It decreases', 'It doubles'], correct: 2, explanation: 'When your returns (4%) are below inflation (6%), your purchasing power decreases — your money buys less over time.' },
      { question: 'What does CPI stand for?', options: ['Credit Price Index', 'Consumer Price Index', 'Capital Price Index', 'Central Price Indicator'], correct: 1, explanation: 'CPI stands for Consumer Price Index — a measure of the average change in prices of goods and services consumed by households.' },
    ],
  },
  {
    id: 'savings-products', title: 'Savings Products in India', category: 'Products', difficulty: 'Beginner', readTime: '6 min',
    content: [
      'India offers several government-backed and bank savings products. Each has different interest rates, liquidity and tax treatment.',
      'Savings Account: Basic liquid account. Interest typically 2.5–7% per year. Fully liquid but low returns.',
      'Fixed Deposit (FD): Lock money for a fixed term at a fixed rate (currently 6–8% for most banks). Penalty for early withdrawal. Safe, predictable.',
      'Recurring Deposit (RD): Fixed monthly contribution, earns similar to FD rates. Good for building discipline.',
      'Public Provident Fund (PPF): 15-year government scheme. Currently 7.1% (verify at time of opening). Tax-free returns, Section 80C deduction. Very safe.',
      'National Savings Certificate (NSC): 5-year scheme from post offices. Fixed interest, Section 80C benefit.',
      'Post Office Savings Schemes: Several schemes available at post offices across India — MIS, SCSS, KVP and more.',
    ],
    keyPoints: ['Different products suit different goals and timelines', 'PPF offers tax-free returns + 80C deduction', 'FDs are safe but rates vary', 'Government schemes offer sovereign guarantee'],
    quiz: [
      { question: 'What is the lock-in period for PPF?', options: ['5 years', '10 years', '15 years', '20 years'], correct: 2, explanation: 'PPF has a 15-year lock-in period, though partial withdrawals are allowed from year 7 onwards.' },
      { question: 'Which product is most liquid?', options: ['PPF', 'FD', 'Savings Account', 'NSC'], correct: 2, explanation: 'A savings account is fully liquid — you can withdraw money at any time without penalty.' },
    ],
  },
  {
    id: 'mutual-funds', title: 'Mutual Funds & SIPs', category: 'Products', difficulty: 'Intermediate', readTime: '7 min',
    content: [
      'A mutual fund pools money from many investors and invests in a diversified portfolio of stocks, bonds or other securities managed by professional fund managers.',
      'SIP (Systematic Investment Plan) means investing a fixed amount regularly (monthly) into a mutual fund. This averages your buying cost over time — called rupee cost averaging.',
      'Types of mutual funds by asset class: Equity funds (stocks — higher risk/potential return), Debt funds (bonds — lower risk), Hybrid funds (mix of both), Liquid funds (money market — very low risk, high liquidity).',
      'Mutual fund returns are not guaranteed. Market-linked funds can go up or down in value. Past performance does not guarantee future results.',
      'Costs to know: Expense ratio (annual fee charged by the fund), Exit load (fee for early redemption). Lower expense ratios are generally better.',
      'Tax: Equity fund gains held less than 1 year are taxed at 20% (STCG). Gains held more than 1 year above ₹1.25 lakh are taxed at 12.5% (LTCG). Verify current rates.',
    ],
    keyPoints: ['Pooled investment managed by professionals', 'SIP = regular fixed investment', 'Returns NOT guaranteed for market-linked funds', 'Different funds suit different risk appetites'],
    quiz: [
      { question: 'What does SIP stand for?', options: ['Savings Investment Plan', 'Systematic Investment Plan', 'Secure Interest Policy', 'Standard Income Plan'], correct: 1, explanation: 'SIP stands for Systematic Investment Plan — a method of investing a fixed amount regularly into a mutual fund.' },
      { question: 'Are mutual fund returns guaranteed?', options: ['Yes, always', 'Yes, for equity funds', 'No, market-linked returns are not guaranteed', 'Only for SIPs'], correct: 2, explanation: 'Market-linked mutual fund returns are NOT guaranteed. NAV can go up or down. Only specific products like fixed deposits guarantee returns.' },
    ],
  },
];

const CATEGORIES_L = ['All', 'Foundations', 'Savings', 'Products'];

function QuizSection({ quiz }: { quiz: Quiz[] }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quiz[current];

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current < quiz.length - 1) {
      setCurrent(c => c + 1); setSelected(null); setAnswered(false);
    } else {
      setDone(true);
    }
  };

  if (done) return (
    <div style={{ textAlign: 'center', padding: '24px', backgroundColor: '#F0F7F4', borderRadius: 12 }}>
      <Award size={36} color={P} style={{ marginBottom: 8 }} />
      <div style={{ fontSize: 20, fontWeight: 800, color: P, marginBottom: 4 }}>Quiz complete!</div>
      <div style={{ fontSize: 15, color: '#6C6C70' }}>You scored <strong style={{ color: P }}>{score}/{quiz.length}</strong></div>
      <button onClick={() => { setCurrent(0); setSelected(null); setAnswered(false); setScore(0); setDone(false); }}
        style={{ marginTop: 16, backgroundColor: P, color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
        Retake quiz
      </button>
    </div>
  );

  return (
    <div style={{ backgroundColor: '#F0F7F4', borderRadius: 12, padding: '20px' }}>
      <div style={{ fontSize: 12, color: '#6C6C70', fontWeight: 600, marginBottom: 8 }}>Question {current + 1} of {quiz.length}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 16, lineHeight: 1.5 }}>{q.question}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct;
          const isSelected = i === selected;
          let bg = '#fff', border = '#E5E7EB', color = '#1C1C1E';
          if (answered) {
            if (isCorrect) { bg = '#EBF7F2'; border = '#40916C'; color = '#40916C'; }
            else if (isSelected && !isCorrect) { bg = '#FDE8E8'; border = '#D62828'; color = '#D62828'; }
          } else if (isSelected) { bg = '#F0F7F4'; border = P; color = P; }
          return (
            <button key={i} onClick={() => handleAnswer(i)} style={{ textAlign: 'left', padding: '12px 14px', borderRadius: 10, border: `1.5px solid ${border}`, backgroundColor: bg, cursor: answered ? 'default' : 'pointer', fontSize: 13, fontWeight: 600, color, display: 'flex', alignItems: 'center', gap: 8 }}>
              {answered && isCorrect ? <CheckCircle size={14} /> : <Circle size={14} />}
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div style={{ marginTop: 12, padding: '10px 14px', backgroundColor: '#fff', borderRadius: 8, fontSize: 13, color: '#3A3A3C', lineHeight: 1.6 }}>
          <strong>Explanation:</strong> {q.explanation}
          <div style={{ marginTop: 10 }}>
            <button onClick={handleNext} style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              {current < quiz.length - 1 ? 'Next question →' : 'See results'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TopicCard({ topic, completed, onComplete }: { topic: Topic; completed: boolean; onComplete: () => void }) {
  const [open, setOpen] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: 16, border: `1px solid ${completed ? '#AEDBC9' : '#F0EDE8'}`, boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: '100%', textAlign: 'left', padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: completed ? '#EBF7F2' : '#F0F7F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {completed ? <CheckCircle size={20} color="#40916C" /> : <BookOpen size={20} color={P} />}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E' }}>{topic.title}</span>
            <span style={{ backgroundColor: topic.difficulty === 'Beginner' ? '#D6EDE4' : '#EBF4F9', color: topic.difficulty === 'Beginner' ? P : '#457B9D', borderRadius: 100, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>{topic.difficulty}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 12, color: '#6C6C70' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={11} /> {topic.readTime}</span>
            <span>{topic.category}</span>
          </div>
        </div>
        {open ? <ChevronUp size={18} color="#6C6C70" /> : <ChevronRight size={18} color="#6C6C70" />}
      </button>

      {open && (
        <div style={{ borderTop: '1px solid #F0EDE8', padding: '20px 24px' }}>
          {/* Content */}
          {topic.content.map((para, i) => (
            <p key={i} style={{ fontSize: 14, color: '#3A3A3C', lineHeight: 1.7, marginBottom: 12 }}>{para}</p>
          ))}

          {/* Key points */}
          <div style={{ backgroundColor: '#F0F7F4', borderRadius: 10, padding: '14px 16px', marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: P, marginBottom: 8 }}>Key takeaways</div>
            <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 13, color: '#3A3A3C', lineHeight: 1.8 }}>
              {topic.keyPoints.map((kp, i) => <li key={i}>{kp}</li>)}
            </ul>
          </div>

          {/* Quiz toggle */}
          <div style={{ marginBottom: 16 }}>
            <button onClick={() => setShowQuiz(s => !s)} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: 'transparent', border: `1.5px solid ${P}`, color: P, borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              {showQuiz ? <><ChevronUp size={14} /> Hide quiz</> : <><Award size={14} /> Take quiz ({topic.quiz.length} questions)</>}
            </button>
          </div>
          {showQuiz && <div style={{ marginBottom: 16 }}><QuizSection quiz={topic.quiz} /></div>}

          {!completed && (
            <button onClick={onComplete} style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 8, padding: '10px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
              Mark as complete ✓
            </button>
          )}
          {completed && <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#40916C', fontWeight: 600 }}><CheckCircle size={16} /> Completed</div>}
        </div>
      )}
    </div>
  );
}

export default function LearnPage() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [category, setCategory] = useState('All');

  const filtered = TOPICS.filter(t => category === 'All' || t.category === category);
  const pct = Math.round((completed.size / TOPICS.length) * 100);

  const toggle = (id: string) => setCompleted(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>Learning Hub</h1>
        <p style={{ fontSize: 14, color: '#6C6C70' }}>Build your financial knowledge with beginner-friendly articles and quizzes</p>
      </div>

      {/* Progress */}
      <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: '20px 24px', border: '1px solid #F0EDE8', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#1C1C1E' }}>Your progress</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: P }}>{completed.size}/{TOPICS.length} topics</span>
          </div>
          <div style={{ height: 8, backgroundColor: '#F0EDE8', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: 8, backgroundColor: P, borderRadius: 4, width: `${pct}%`, transition: 'width 0.5s' }} />
          </div>
        </div>
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: P }}>{pct}%</div>
          <div style={{ fontSize: 12, color: '#6C6C70' }}>complete</div>
        </div>
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {CATEGORIES_L.map(c => (
          <button key={c} onClick={() => setCategory(c)} style={{
            padding: '7px 16px', borderRadius: 100, border: `1.5px solid ${category === c ? P : '#E5E7EB'}`,
            backgroundColor: category === c ? P : '#fff', color: category === c ? '#fff' : '#6C6C70',
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>{c}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(topic => (
          <TopicCard key={topic.id} topic={topic} completed={completed.has(topic.id)} onComplete={() => toggle(topic.id)} />
        ))}
      </div>
    </div>
  );
}
