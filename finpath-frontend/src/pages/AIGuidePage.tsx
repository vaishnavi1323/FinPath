import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, RefreshCw, Info } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, filterByMonth, getCategoryBreakdown } from '../utils/helpers';

const P = '#2D6A4F';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

// Rule-based demo responses
function getDemoResponse(input: string, context?: string): string {
  const q = input.toLowerCase();

  if (q.includes('budget') && (q.includes('what') || q.includes('how') || q.includes('explain')))
    return 'A budget is a plan for your money. It helps you decide in advance how to allocate your income across needs, wants and savings. A popular framework is the 50/30/20 rule — 50% for essentials (rent, food, bills), 30% for discretionary spending, and 20% for savings. Would you like help building a budget?';

  if (q.includes('emergency fund'))
    return 'An emergency fund is money set aside for unexpected situations — job loss, medical emergencies or urgent repairs. Most financial educators suggest saving 3–6 months of essential expenses in a liquid, safe account like a savings account or liquid mutual fund. This way you do not need to take on debt in a crisis.';

  if (q.includes('sip') || (q.includes('systematic') && q.includes('investment')))
    return 'A SIP (Systematic Investment Plan) is a way to invest a fixed amount regularly — usually monthly — into a mutual fund. It is a disciplined approach that averages your buying cost over time (called rupee cost averaging). Important: SIP returns in market-linked funds are NOT guaranteed. The value of your investment can go up or down.';

  if (q.includes('ppf') || q.includes('public provident'))
    return 'PPF (Public Provident Fund) is a government-backed savings scheme with a 15-year lock-in. It currently offers around 7.1% interest (verify the current rate at India Post or your bank). The interest and maturity amount are tax-free, and contributions qualify for Section 80C deductions. It is considered very safe as it carries a government guarantee.';

  if (q.includes('fd') || q.includes('fixed deposit'))
    return 'A Fixed Deposit (FD) lets you lock a lump sum with a bank for a fixed term at a guaranteed interest rate (typically 6–8% for most banks currently — rates vary). The interest is predictable and the principal is safe (up to ₹5 lakh is insured per depositor per bank by DICGC). The downside is liquidity — withdrawing early usually incurs a penalty.';

  if (q.includes('inflation'))
    return 'Inflation means prices rise over time, so your money buys less in the future. India\'s inflation is measured by the CPI (Consumer Price Index). The RBI targets around 4% inflation. If your savings earn less than the inflation rate, your real purchasing power is declining. This is why keeping all your money in a low-interest account long-term can be a risk.';

  if (q.includes('credit score') || q.includes('cibil'))
    return 'A credit score (like CIBIL score in India) is a 3-digit number (300–900) that shows how creditworthy you are based on your borrowing and repayment history. A score above 750 is generally considered good. It is used by banks when you apply for loans or credit cards. You can improve your score by paying bills on time, keeping credit utilisation low and maintaining old credit accounts.';

  if (q.includes('tax') && (q.includes('save') || q.includes('section 80')))
    return 'Under Section 80C of the Income Tax Act, you can claim deductions up to ₹1.5 lakh per year for eligible investments. These include PPF, ELSS mutual funds, EPF contributions, life insurance premiums, NSC and more. This reduces your taxable income. Note: Tax laws change — always verify with the latest IT department guidelines or a tax professional.';

  if (q.includes('mutual fund') && (q.includes('what') || q.includes('how')))
    return 'A mutual fund pools money from many investors and invests in a diversified portfolio of stocks, bonds or other securities, managed by professional fund managers. Types include equity funds (higher risk/return), debt funds (lower risk), hybrid funds (mix) and liquid funds (very low risk, high liquidity). Returns for market-linked funds are NOT guaranteed. Always read the scheme information document before investing.';

  if (q.includes('scheme') && (q.includes('government') || q.includes('eligible')))
    return 'India has many government schemes covering education, savings, employment, entrepreneurship and more. Visit the Scheme Finder section in FinPath to explore central government schemes. For the most comprehensive list, check myscheme.gov.in which lets you filter by state, age, income and category. Remember to verify eligibility directly on official government websites.';

  if (q.includes('spend') || q.includes('expenses')) {
    if (context) return `Based on your recorded data: ${context}\n\nThis is calculated from the transactions you have entered in FinPath. To get more accurate insights, make sure your transactions are up to date.`;
    return 'To see your spending breakdown, head to the Dashboard or My Transactions section. There you can see categorised expenses, monthly trends and your top spending categories. Would you like me to explain any specific spending pattern?';
  }

  if (q.includes('save') && (q.includes('how') || q.includes('tips') || q.includes('more')))
    return 'Here are practical saving tips for India:\n• Pay yourself first — transfer savings before spending\n• Use SIP for regular, automated investing\n• Track all expenses, even small ones\n• Cook at home more often — food is a big expense category\n• Cancel unused subscriptions\n• Compare prices before big purchases\n• Take advantage of government savings schemes like PPF, SSY or NSC\n• Build an emergency fund first before investing';

  if (q.includes('loan') || q.includes('emi'))
    return 'An EMI (Equated Monthly Instalment) is a fixed monthly payment for a loan, covering both principal and interest. When taking any loan, check: the interest rate (compare effective annual rate across lenders), processing fees, prepayment charges and total interest payable over the loan term. Try to minimise high-interest debt (credit cards, personal loans) and prioritise clearing it quickly.';

  if (q.includes('hello') || q.includes('hi') || q.includes('namaste') || q.includes('hey'))
    return 'Namaste! I am FinPath\'s AI Guide. I can help you understand financial concepts, explain terms, discuss budgeting strategies, explain savings products and much more. What would you like to learn about today?\n\n*Note: I am running in demo mode. I provide financial education, not personalised financial advice.*';

  if (q.includes('invest') && (q.includes('start') || q.includes('beginner') || q.includes('new')))
    return 'For beginners in India, a sensible starting sequence is:\n1. Build an emergency fund first (3–6 months of expenses)\n2. Start a PPF account for safe, tax-free, long-term saving\n3. Consider an index fund SIP once you have a stable income\n4. Learn about FDs and RDs for medium-term goals\n\nAlways understand what you are investing in before putting in money. Market-linked investments carry risk. This is for educational purposes only — not investment advice.';

  return 'That is a great question! As your financial education guide, I can help you understand:\n• Financial concepts (interest, inflation, credit scores)\n• Indian savings products (FD, RD, PPF, SIP)\n• Government schemes and eligibility\n• Budgeting and saving strategies\n• Your spending patterns from the dashboard\n\nCould you rephrase your question or choose a topic from the suggestions above?';
}

const SUGGESTIONS = [
  'What is compound interest?',
  'How do I build an emergency fund?',
  'Explain PPF in simple terms',
  'What is a SIP?',
  'How can I save more money?',
  'What government schemes am I eligible for?',
  'Explain inflation',
  'How do I improve my credit score?',
];

export default function AIGuidePage() {
  const { transactions, user } = useFinance();
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: `Namaste${user?.name ? `, ${user.name.split(' ')[0]}` : ''}! I am FinPath's AI Guide.\n\nI can help you:\n• Understand financial terms and concepts\n• Explain savings and investment products\n• Discuss budgeting and planning\n• Explore government scheme eligibility\n• Interpret your spending patterns\n\n**Demo Mode:** I am running with pre-built educational responses. To enable live AI, add your Gemini API key to the environment variables.\n\nWhat would you like to learn about today?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [shareContext, setShareContext] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getContext = () => {
    if (!shareContext) return undefined;
    const now = new Date();
    const monthTx = filterByMonth(transactions, now.getMonth() + 1, now.getFullYear());
    const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const breakdown = getCategoryBreakdown(monthTx);
    const topCat = breakdown[0];
    return `This month: income ${formatCurrency(income)}, expenses ${formatCurrency(expenses)}, savings ${formatCurrency(Math.max(0, income - expenses))}. ${topCat ? `Highest spending category: ${topCat.category} (${formatCurrency(topCat.amount)}).` : ''}`;
  };

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim(), timestamp: new Date() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);

    // Simulate thinking delay
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));

    const response = getDemoResponse(text, getContext());
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', text: response, timestamp: new Date() };
    setMessages(m => [...m, aiMsg]);
    setLoading(false);
  };

  const clear = () => setMessages(messages.slice(0, 1));

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={22} color={P} /> AI Financial Guide
          </h1>
          <p style={{ fontSize: 14, color: '#6C6C70' }}>Financial education assistant — not a financial advisor</p>
        </div>
        <button onClick={clear} style={{ display: 'flex', alignItems: 'center', gap: 5, backgroundColor: 'transparent', border: '1.5px solid #E5E7EB', color: '#6C6C70', borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          <RefreshCw size={13} /> Clear
        </button>
      </div>

      {/* Demo notice */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#FBF6EC', borderRadius: 10, padding: '10px 14px', marginBottom: 12, fontSize: 12, color: '#8A6914', fontWeight: 500 }}>
        <Info size={14} />
        <span>Running in Demo Mode with educational responses. For live AI, add VITE_GEMINI_API_KEY to your .env file.</span>
      </div>

      {/* Context toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <button onClick={() => setShareContext(s => !s)} style={{ display: 'flex', alignItems: 'center', gap: 6, backgroundColor: shareContext ? '#F0F7F4' : '#fff', border: `1.5px solid ${shareContext ? P : '#E5E7EB'}`, color: shareContext ? P : '#6C6C70', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: shareContext ? P : 'transparent', border: `1.5px solid ${shareContext ? P : '#D1D5DB'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {shareContext && <span style={{ color: '#fff', fontSize: 9 }}>✓</span>}
          </div>
          Share my dashboard context with AI
        </button>
        <span style={{ fontSize: 11, color: '#8D99AE' }}>Only current month summary is shared when enabled</span>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingRight: 4, marginBottom: 12 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: msg.role === 'assistant' ? P : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
              {msg.role === 'assistant' ? <Sparkles size={15} color="#fff" /> : <User size={15} color="#6C6C70" />}
            </div>
            <div style={{ maxWidth: '78%', backgroundColor: msg.role === 'user' ? '#F0F7F4' : '#fff', borderRadius: msg.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px', padding: '12px 16px', border: '1px solid #F0EDE8', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: 14, color: '#1C1C1E', lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{msg.text}</div>
              <div style={{ fontSize: 10, color: '#8D99AE', marginTop: 6 }}>{msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: P, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Sparkles size={15} color="#fff" />
            </div>
            <div style={{ backgroundColor: '#fff', borderRadius: '4px 16px 16px 16px', padding: '14px 18px', border: '1px solid #F0EDE8' }}>
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#D6EDE4', animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: '#6C6C70', fontWeight: 600, marginBottom: 8 }}>Try asking:</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => send(s)} style={{ backgroundColor: '#fff', border: '1.5px solid #E5E7EB', color: '#3A3A3C', borderRadius: 100, padding: '6px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, backgroundColor: '#fff', border: '1.5px solid #E5E7EB', borderRadius: 14, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
            placeholder="Ask a financial question..."
            rows={1}
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#1C1C1E', fontFamily: 'inherit', resize: 'none', backgroundColor: 'transparent', lineHeight: 1.5 }}
          />
        </div>
        <button onClick={() => send(input)} disabled={!input.trim() || loading}
          style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: input.trim() ? P : '#E5E7EB', border: 'none', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Send size={18} color={input.trim() ? '#fff' : '#9CA3AF'} />
        </button>
      </div>
      <p style={{ fontSize: 11, color: '#8D99AE', textAlign: 'center', marginTop: 8 }}>FinPath provides financial education only, not personalised financial advice.</p>
    </div>
  );
}
