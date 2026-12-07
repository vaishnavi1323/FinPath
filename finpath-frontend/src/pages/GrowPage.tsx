import { useState } from 'react';
import { TrendingUp, ShieldCheck, Droplets, Clock, FileText, ArrowLeft, ExternalLink, Info, Scale } from 'lucide-react';

const P = '#2D6A4F';

interface ProductGuide {
  id: string;
  name: string;
  shortName: string;
  category: 'Banking' | 'Government-Backed' | 'Market-Linked' | 'Core Concepts';
  riskLevel: 'Very Low' | 'Low' | 'Moderate to High' | 'Concept';
  liquidity: 'High' | 'Moderate' | 'Low (Lock-in)' | 'N/A';
  horizon: string;
  summary: string;
  whatItIs: string;
  howItWorks: string;
  riskConsiderations: string;
  taxConsiderations: string;
  advantages: string[];
  limitations: string[];
  whoMightLearnMore: string;
  officialSource?: { label: string; url: string };
}

const PRODUCTS: ProductGuide[] = [
  {
    id: 'savings-account',
    name: 'Savings Account',
    shortName: 'Savings A/c',
    category: 'Banking',
    riskLevel: 'Very Low',
    liquidity: 'High',
    horizon: 'Short-term / Daily use & Emergency buffer',
    summary: 'A basic bank account for storing day-to-day money and emergency cash with instant access.',
    whatItIs: 'A deposit account offered by banks and post offices where you can deposit and withdraw money anytime while earning modest interest.',
    howItWorks: 'You deposit funds via UPI, NEFT, or cash. The bank calculates interest daily on the end-of-day balance and credits it quarterly or monthly.',
    riskConsiderations: 'Very low credit risk. Deposits in scheduled banks are insured up to ₹5 lakh per depositor per bank by DICGC. Main risk is inflation eroding purchasing power if rates are below inflation.',
    taxConsiderations: 'Interest earned is taxable under "Income from Other Sources". Under the old tax regime, Section 80TTA allows deduction up to ₹10,000 on savings account interest (verify current rules).',
    advantages: ['Instant liquidity via ATM, UPI, and net banking', 'Safe place for emergency funds', 'Low minimum balance options (BSBDA / zero-balance)'],
    limitations: ['Lower interest rates (often 2.5%–4%, though some banks offer more)', 'Returns may trail inflation over long periods'],
    whoMightLearnMore: 'Students, first-job earners, and anyone building a basic emergency fund or managing monthly expenses.',
    officialSource: { label: 'RBI — Depositor Education', url: 'https://www.rbi.org.in/' },
  },
  {
    id: 'fixed-deposit',
    name: 'Fixed Deposit (FD)',
    shortName: 'FD',
    category: 'Banking',
    riskLevel: 'Low',
    liquidity: 'Moderate',
    horizon: '6 months to 5+ years',
    summary: 'Lock a lump sum for a chosen tenure at a predetermined interest rate.',
    whatItIs: 'A term deposit with a bank, post office, or NBFC where money is held for a fixed period at an agreed interest rate.',
    howItWorks: 'You deposit a one-time amount for a chosen duration (7 days to 10 years). Interest can be paid periodically or compounded and paid at maturity.',
    riskConsiderations: 'Bank FDs are covered up to ₹5 lakh per depositor per bank under DICGC insurance. Corporate/NBFC FDs carry higher credit risk. Early withdrawal usually incurs a penalty.',
    taxConsiderations: 'Interest is fully taxable at your income tax slab rate. Banks deduct TDS if total FD interest in a financial year exceeds prescribed thresholds. 5-year tax-saver FDs qualify under Section 80C (old regime).',
    advantages: ['Predictable maturity value', 'Flexible tenures', 'Senior citizens often receive slightly higher rates'],
    limitations: ['Premature withdrawal penalty reduces effective return', 'Interest is taxed at slab rate, reducing post-tax return'],
    whoMightLearnMore: 'Savers looking for capital preservation for known short-to-medium-term goals (e.g., tuition fees, travel, buffer funds).',
    officialSource: { label: 'DICGC Deposit Insurance', url: 'https://www.dicgc.org.in/' },
  },
  {
    id: 'recurring-deposit',
    name: 'Recurring Deposit (RD)',
    shortName: 'RD',
    category: 'Banking',
    riskLevel: 'Low',
    liquidity: 'Moderate',
    horizon: '6 months to 5 years',
    summary: 'Build savings steadily with fixed monthly deposits over a chosen period.',
    whatItIs: 'A term deposit that lets you save a fixed amount every month rather than needing a lump sum upfront.',
    howItWorks: 'You commit to depositing a chosen amount each month for a set tenure (e.g., 12 or 24 months). Each installment earns interest until maturity.',
    riskConsiderations: 'Low risk with scheduled banks and India Post (up to ₹5 lakh DICGC limit for banks). Missing monthly installments can trigger small penalties.',
    taxConsiderations: 'Interest earned is taxable as per your income slab, similar to Fixed Deposits.',
    advantages: ['Builds a regular monthly saving habit', 'Accessible with small monthly amounts (as low as ₹100–₹500)', 'Predictable maturity amount'],
    limitations: ['Lower flexibility if income is irregular', 'Taxable interest; premature closure may reduce interest rate'],
    whoMightLearnMore: 'Students with pocket money, salaried beginners saving for a laptop or short-term goal.',
    officialSource: { label: 'India Post RD Info', url: 'https://www.indiapost.gov.in/' },
  },
  {
    id: 'ppf',
    name: 'Public Provident Fund (PPF)',
    shortName: 'PPF',
    category: 'Government-Backed',
    riskLevel: 'Very Low',
    liquidity: 'Low (Lock-in)',
    horizon: 'Long-term (15+ years)',
    summary: 'Government-backed long-term savings scheme with tax-exempt interest and maturity.',
    whatItIs: 'A central government savings scheme designed to encourage long-term retirement and wealth-building savings with sovereign backing.',
    howItWorks: 'Open an account at a post office or authorised bank. Deposit ₹500 to ₹1.5 lakh per financial year. The Government of India reviews the interest rate quarterly. Tenure is 15 years, extendable in 5-year blocks.',
    riskConsiderations: 'Backed by the Government of India (sovereign guarantee). Main consideration is low liquidity during the 15-year lock-in period (partial withdrawals allowed only after specified years).',
    taxConsiderations: 'Follows Exempt-Exempt-Exempt (EEE) status under current rules: contributions qualify for Section 80C (old regime), interest earned is tax-free, and maturity proceeds are tax-free. Always verify current tax rules.',
    advantages: ['Sovereign guarantee — very high safety', 'Tax-free compounding over 15 years', 'Minimum ₹500/year keeps the account active'],
    limitations: ['15-year lock-in reduces short-term access', 'Annual deposit capped at ₹1.5 lakh', 'Interest rate is reset periodically by the government'],
    whoMightLearnMore: 'Young earners, self-employed individuals without EPF, and families planning long-term tax-efficient savings.',
    officialSource: { label: 'National Savings Institute', url: 'https://www.nsiindia.gov.in/' },
  },
  {
    id: 'mutual-funds-sip',
    name: 'Mutual Funds & SIPs',
    shortName: 'Mutual Funds',
    category: 'Market-Linked',
    riskLevel: 'Moderate to High',
    liquidity: 'High',
    horizon: '3–5+ years (Equity: 5+ years)',
    summary: 'Pooled market-linked investments managed by SEBI-regulated asset management companies.',
    whatItIs: 'A mutual fund collects money from many investors to buy a diversified basket of stocks (equity), bonds (debt), or both (hybrid). A SIP (Systematic Investment Plan) is simply a method of investing a fixed amount periodically.',
    howItWorks: 'You buy units of a fund at its Net Asset Value (NAV). As market prices of underlying securities move, the NAV moves up or down. SIPs automate regular investments across market highs and lows.',
    riskConsiderations: 'Market-linked returns are NOT guaranteed. Equity funds can experience significant short-term volatility or losses. Debt funds carry interest-rate and credit risks. Always read the Scheme Information Document (SID).',
    taxConsiderations: 'Capital gains tax depends on fund type (equity vs debt) and holding period. Rules were updated in recent Finance Acts — verify current STCG/LTCG rates before transacting.',
    advantages: ['Professional diversification even with small amounts', 'High liquidity in open-ended funds (except ELSS 3-year lock-in)', 'Transparent daily NAV and SEBI oversight'],
    limitations: ['No guaranteed returns; value can drop', 'Annual expense ratio reduces net return', 'Requires patience and understanding of risk'],
    whoMightLearnMore: 'Long-term learners who already have an emergency fund and want to understand how market-linked wealth creation works.',
    officialSource: { label: 'SEBI Investor Portal', url: 'https://investor.sebi.gov.in/' },
  },
  {
    id: 'govt-savings',
    name: 'Other Government-Backed Savings (NSC, SSY, SCSS)',
    shortName: 'Govt Schemes',
    category: 'Government-Backed',
    riskLevel: 'Very Low',
    liquidity: 'Low (Lock-in)',
    horizon: '5 to 21 years depending on scheme',
    summary: 'Post office and small savings schemes tailored to specific life goals like girl child education or senior income.',
    whatItIs: 'A family of central government small savings instruments including National Savings Certificate (NSC), Sukanya Samriddhi Yojana (SSY), and Senior Citizens Savings Scheme (SCSS).',
    howItWorks: 'Rates are set quarterly by the Ministry of Finance. Accounts are opened through India Post or designated banks with government-backed principal and interest.',
    riskConsiderations: 'Sovereign-backed with very low default risk. Lock-in periods and eligibility restrictions apply (e.g., SSY is only for a girl child under 10).',
    taxConsiderations: 'Varies by scheme: SSY enjoys EEE tax exemption; NSC interest is taxable (though reinvested years 1–4 may qualify for 80C under old regime); SCSS interest is taxable.',
    advantages: ['Sovereign guarantee', 'Tailored to specific family needs', 'Available across post offices nationwide'],
    limitations: ['Strict eligibility and lock-in conditions', 'Rates can change for new deposits each quarter'],
    whoMightLearnMore: 'Parents of young daughters (SSY), families seeking fixed-tenure government options (NSC), or retirees (SCSS).',
    officialSource: { label: 'India Post Schemes', url: 'https://www.indiapost.gov.in/' },
  },
  {
    id: 'core-concepts',
    name: 'Inflation, Risk, Liquidity & Tax Basics',
    shortName: 'Core Concepts',
    category: 'Core Concepts',
    riskLevel: 'Concept',
    liquidity: 'N/A',
    horizon: 'Applies to every financial decision',
    summary: 'The four pillars that determine whether a financial product actually fits your goal.',
    whatItIs: 'Every financial choice balances four trade-offs: Inflation (loss of purchasing power), Risk (chance of losing value), Liquidity (how fast you can access cash), and Tax (how much you keep after tax).',
    howItWorks: 'Before choosing any product, evaluate: (1) When do I need the money? (Liquidity/Horizon), (2) Can I afford temporary drops? (Risk), (3) Does the post-tax return beat inflation? (Real return).',
    riskConsiderations: 'Focusing on only one factor — such as chasing high returns while ignoring liquidity or risk, or holding 100% cash and ignoring inflation — leads to mismatched goals.',
    taxConsiderations: 'Nominal return minus tax minus inflation equals your real purchasing-power gain. Comparing products on post-tax returns gives a clearer picture.',
    advantages: ['Prevents mismatching short-term money with long-term risky products', 'Helps spot misleading return claims'],
    limitations: ['Requires reviewing your goals periodically as life stages change'],
    whoMightLearnMore: 'Everyone starting their financial literacy journey on FinPath.',
    officialSource: { label: 'NCFE Financial Education', url: 'https://www.ncfe.org.in/' },
  },
];

const CATEGORIES = ['All', 'Banking', 'Government-Backed', 'Market-Linked', 'Core Concepts'] as const;

export default function GrowPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<ProductGuide | null>(null);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = PRODUCTS.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  if (activeProduct) {
    return (
      <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
        <button
          onClick={() => setActiveProduct(null)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: P, fontSize: 14, fontWeight: 700, cursor: 'pointer', marginBottom: 20, padding: 0 }}
        >
          <ArrowLeft size={16} /> Back to Savings & Investment Explorer
        </button>

        <div style={{ backgroundColor: '#fff', borderRadius: 20, padding: '28px 32px', border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ backgroundColor: '#F0F7F4', color: P, borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 700 }}>{activeProduct.category}</span>
            <span style={{ backgroundColor: '#F5F5F5', color: '#3A3A3C', borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>Risk: {activeProduct.riskLevel}</span>
            <span style={{ backgroundColor: '#EBF4F9', color: '#457B9D', borderRadius: 100, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>Liquidity: {activeProduct.liquidity}</span>
          </div>

          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1C1C1E', marginBottom: 8 }}>{activeProduct.name}</h1>
          <p style={{ fontSize: 15, color: '#6C6C70', lineHeight: 1.6, marginBottom: 24 }}>{activeProduct.summary}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
            <div style={{ backgroundColor: '#FAF8F5', borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: P, marginBottom: 6 }}>What it is</div>
              <p style={{ fontSize: 13, color: '#3A3A3C', lineHeight: 1.65, margin: 0 }}>{activeProduct.whatItIs}</p>
            </div>
            <div style={{ backgroundColor: '#FAF8F5', borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: P, marginBottom: 6 }}>How it works</div>
              <p style={{ fontSize: 13, color: '#3A3A3C', lineHeight: 1.65, margin: 0 }}>{activeProduct.howItWorks}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
            <div style={{ border: '1px solid #F0EDE8', borderRadius: 14, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 6 }}>
                <ShieldCheck size={15} color={P} /> Risk & Safety Considerations
              </div>
              <p style={{ fontSize: 13, color: '#3A3A3C', lineHeight: 1.65, margin: 0 }}>{activeProduct.riskConsiderations}</p>
            </div>
            <div style={{ border: '1px solid #F0EDE8', borderRadius: 14, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 6 }}>
                <FileText size={15} color="#457B9D" /> Tax Considerations
              </div>
              <p style={{ fontSize: 13, color: '#3A3A3C', lineHeight: 1.65, margin: 0 }}>{activeProduct.taxConsiderations}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
            <div style={{ backgroundColor: '#F0F7F4', borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: P, marginBottom: 8 }}>Advantages</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: '#1C1C1E', lineHeight: 1.8 }}>
                {activeProduct.advantages.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div style={{ backgroundColor: '#FDF1EE', borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#C0482A', marginBottom: 8 }}>Limitations</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: '#1C1C1E', lineHeight: 1.8 }}>
                {activeProduct.limitations.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px', backgroundColor: '#FAF8F5', borderRadius: 12 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#6C6C70', marginBottom: 2 }}>WHO MIGHT LEARN MORE</div>
              <div style={{ fontSize: 13, color: '#1C1C1E', fontWeight: 500 }}>{activeProduct.whoMightLearnMore}</div>
              <div style={{ fontSize: 12, color: '#6C6C70', marginTop: 4 }}>Typical time horizon: <strong>{activeProduct.horizon}</strong></div>
            </div>
            {activeProduct.officialSource && (
              <a
                href={activeProduct.officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, backgroundColor: P, color: '#fff', borderRadius: 10, padding: '9px 16px', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}
              >
                <ExternalLink size={13} /> {activeProduct.officialSource.label}
              </a>
            )}
          </div>

          <p style={{ fontSize: 12, color: '#8D99AE', marginTop: 18, lineHeight: 1.6 }}>
            Educational overview only — FinPath does not rank products as guaranteed best investments, offer stock picks, or promise returns. Always verify current rates and tax rules from official sources.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>
            Savings & Investment Explorer
          </h1>
          <p style={{ fontSize: 14, color: '#6C6C70' }}>
            Beginner-friendly educational guides to Indian savings products and core money concepts
          </p>
        </div>
        <button
          onClick={() => setShowCompare((v) => !v)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, backgroundColor: showCompare ? P : '#fff', color: showCompare ? '#fff' : P, border: `1.5px solid ${P}`, borderRadius: 10, padding: '9px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
        >
          <Scale size={15} /> {showCompare ? 'Hide Comparison' : 'Compare Options'}
        </button>
      </div>

      {/* Educational disclaimer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#FBF6EC', borderRadius: 10, padding: '10px 14px', marginBottom: 20, fontSize: 12, color: '#8A6914', fontWeight: 500 }}>
        <Info size={15} style={{ flexShrink: 0 }} />
        <span>Educational resource only. FinPath does not recommend specific products, pick stocks, or guarantee returns.</span>
      </div>

      {/* Comparison Matrix */}
      {showCompare && (
        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 20, border: '1px solid #F0EDE8', marginBottom: 24, overflowX: 'auto' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 12 }}>Educational Comparison</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #F0EDE8', textAlign: 'left', color: '#6C6C70' }}>
                <th style={{ padding: '10px 12px' }}>Option</th>
                <th style={{ padding: '10px 12px' }}>Risk Level</th>
                <th style={{ padding: '10px 12px' }}>Liquidity</th>
                <th style={{ padding: '10px 12px' }}>Typical Horizon</th>
                <th style={{ padding: '10px 12px' }}>Return Nature</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.filter((p) => p.category !== 'Core Concepts').map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #F7F5F2', cursor: 'pointer' }} onClick={() => setActiveProduct(p)}>
                  <td style={{ padding: '10px 12px', fontWeight: 700, color: P }}>{p.name}</td>
                  <td style={{ padding: '10px 12px' }}>{p.riskLevel}</td>
                  <td style={{ padding: '10px 12px' }}>{p.liquidity}</td>
                  <td style={{ padding: '10px 12px', color: '#6C6C70' }}>{p.horizon}</td>
                  <td style={{ padding: '10px 12px', color: '#3A3A3C' }}>
                    {p.category === 'Market-Linked' ? 'Market-linked (variable)' : 'Fixed / Govt-notified'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Filter pills */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '7px 16px',
              borderRadius: 100,
              border: `1.5px solid ${selectedCategory === cat ? P : '#E5E7EB'}`,
              backgroundColor: selectedCategory === cat ? P : '#fff',
              color: selectedCategory === cat ? '#fff' : '#6C6C70',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
        {filtered.map((prod) => (
          <div
            key={prod.id}
            onClick={() => setActiveProduct(prod)}
            style={{
              backgroundColor: '#fff',
              borderRadius: 16,
              padding: 22,
              border: '1px solid #F0EDE8',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ backgroundColor: '#F0F7F4', color: P, borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{prod.category}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#6C6C70' }}>Risk: {prod.riskLevel}</span>
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#1C1C1E', marginBottom: 8 }}>{prod.name}</h3>
              <p style={{ fontSize: 13, color: '#6C6C70', lineHeight: 1.6, marginBottom: 16 }}>{prod.summary}</p>
            </div>

            <div style={{ borderTop: '1px solid #F5F5F5', paddingTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#6C6C70' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Droplets size={13} color="#457B9D" /> {prod.liquidity}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={13} color={P} /> {prod.horizon.split('(')[0].trim()}
              </span>
              <span style={{ color: P, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3 }}>
                <TrendingUp size={13} /> Read
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
