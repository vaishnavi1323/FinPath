import { useState, useMemo } from 'react';
import { Search, Filter, ExternalLink, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Info } from 'lucide-react';

const P = '#2D6A4F';

interface Scheme {
  id: string;
  name: string;
  category: string;
  level: 'Central' | 'State';
  state?: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  documents: string[];
  applicationProcess: string;
  officialUrl: string;
  source: string;
  lastVerified: string;
  incomeLimit?: string;
  ageRange?: string;
}

const SCHEMES: Scheme[] = [
  {
    id: 's1', name: 'PM Jan Dhan Yojana', category: 'Savings', level: 'Central',
    description: 'National mission for financial inclusion to ensure access to financial services — savings accounts, remittance, credit, insurance and pension.',
    eligibility: ['Indian citizen', 'Age 10 years and above', 'No existing bank account required'],
    benefits: ['Zero-balance savings account', 'RuPay debit card', 'Accidental insurance cover up to ₹2 lakh', 'Overdraft facility up to ₹10,000'],
    documents: ['Aadhaar card', 'Passport / Voter ID / Driving licence (any one)'],
    applicationProcess: 'Visit any bank branch or business correspondent. Fill the account opening form with KYC documents.',
    officialUrl: 'https://pmjdy.gov.in/',
    source: 'pmjdy.gov.in', lastVerified: 'Nov 2026', ageRange: '10+',
  },
  {
    id: 's2', name: 'National Scholarship Portal (NSP)', category: 'Scholarship', level: 'Central',
    description: 'One-stop platform for students to apply for central government scholarships — pre-matric, post-matric and merit-cum-means based.',
    eligibility: ['Indian students', 'Enrolled in recognised institution', 'Income criteria varies by scheme', 'Minimum 50% marks in previous exam (varies)'],
    benefits: ['Scholarships ranging from ₹1,000 to ₹50,000+ per year depending on scheme', 'Covers tuition, hostel, books'],
    documents: ['Aadhaar card', 'Bank account', 'Income certificate', 'Marks certificate', 'Bonafide certificate from institution'],
    applicationProcess: 'Register at scholarships.gov.in, choose the applicable scheme, fill the form and upload documents.',
    officialUrl: 'https://scholarships.gov.in/',
    source: 'scholarships.gov.in', lastVerified: 'Nov 2026', incomeLimit: 'Varies by scheme (typically ₹2.5L–₹8L per annum)', ageRange: 'Students',
  },
  {
    id: 's3', name: 'PM Mudra Yojana (PMMY)', category: 'Entrepreneurship', level: 'Central',
    description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income-generating activities.',
    eligibility: ['Indian citizen', 'Age 18–65 years', 'Non-corporate small business or micro enterprise', 'No default on existing loans'],
    benefits: ['Shishu: loans up to ₹50,000', 'Kishore: loans ₹50,000 to ₹5 lakh', 'Tarun: loans ₹5 lakh to ₹10 lakh', 'No collateral required for Shishu loans'],
    documents: ['Aadhaar card', 'PAN card', 'Business proof', 'Bank statements (6 months)', 'Passport photos'],
    applicationProcess: 'Apply at any scheduled commercial bank, MFI, NBFC or via Udyamimitra portal.',
    officialUrl: 'https://www.mudra.org.in/',
    source: 'mudra.org.in', lastVerified: 'Nov 2026',
  },
  {
    id: 's4', name: 'PM Kisan Samman Nidhi', category: 'Employment', level: 'Central',
    description: 'Income support of ₹6,000 per year to small and marginal farmer families.',
    eligibility: ['Small and marginal farmer families', 'Landholding up to 2 hectares', 'Indian citizen'],
    benefits: ['₹6,000 per year in three equal instalments of ₹2,000', 'Direct bank transfer'],
    documents: ['Aadhaar card', 'Land ownership documents', 'Bank account details'],
    applicationProcess: 'Register via pmkisan.gov.in or through local Common Service Centre (CSC) or agriculture department.',
    officialUrl: 'https://pmkisan.gov.in/',
    source: 'pmkisan.gov.in', lastVerified: 'Nov 2026',
  },
  {
    id: 's5', name: 'Sukanya Samriddhi Yojana (SSY)', category: 'Savings', level: 'Central',
    description: 'Government savings scheme for girl children to meet education and marriage expenses.',
    eligibility: ['Parents or guardians of girl child', 'Girl child below 10 years of age', 'Indian resident'],
    benefits: ['High interest rate (currently 8.2% — verify at time of application)', 'Tax deduction under Section 80C', 'Tax-free maturity amount', 'Partial withdrawal allowed for education'],
    documents: ['Birth certificate of girl child', 'Aadhaar/PAN of parent', 'Address proof'],
    applicationProcess: 'Open account at any post office or authorised bank. Minimum deposit ₹250 per year.',
    officialUrl: 'https://www.indiapost.gov.in/',
    source: 'indiapost.gov.in', lastVerified: 'Nov 2026', ageRange: 'Below 10 (girl child)',
  },
  {
    id: 's6', name: 'Atal Pension Yojana (APY)', category: 'Retirement', level: 'Central',
    description: 'Government pension scheme for unorganised sector workers ensuring a fixed pension after age 60.',
    eligibility: ['Indian citizen', 'Age 18–40 years', 'Has savings bank account', 'Not an income tax payer (for government co-contribution)'],
    benefits: ['Fixed monthly pension of ₹1,000 to ₹5,000 after age 60', 'Government co-contributes 50% for eligible subscribers'],
    documents: ['Aadhaar card', 'Savings bank account', 'Mobile number'],
    applicationProcess: 'Apply at your bank branch or via net banking. Contributions are auto-debited monthly.',
    officialUrl: 'https://www.npscra.nsdl.co.in/',
    source: 'npscra.nsdl.co.in', lastVerified: 'Nov 2026', ageRange: '18–40',
  },
  {
    id: 's7', name: 'PM Skill Development Scheme (PMKVY)', category: 'Skill Development', level: 'Central',
    description: 'Free skill training and certification for youth to improve employability.',
    eligibility: ['Indian youth', 'School/college dropouts or unemployed', 'Age 15–45 years (varies by course)'],
    benefits: ['Free training', 'Government-recognised certification', 'Post-training job placement support', 'Monetary reward on certification'],
    documents: ['Aadhaar card', 'Educational certificates', 'Bank account'],
    applicationProcess: 'Find a PMKVY training centre at skillindia.gov.in and enrol for a relevant course.',
    officialUrl: 'https://www.pmkvyofficial.org/',
    source: 'pmkvyofficial.org', lastVerified: 'Nov 2026', ageRange: '15–45',
  },
  {
    id: 's8', name: 'Beti Bachao Beti Padhao', category: 'Women', level: 'Central',
    description: 'Multi-sectoral programme to address declining Child Sex Ratio and promote welfare and education of the girl child.',
    eligibility: ['Families with girl children', 'All states (focus on select districts)'],
    benefits: ['Awareness and sensitisation', 'Links to Sukanya Samriddhi Yojana', 'Education support and counselling'],
    documents: ['Varies by state and implementing scheme'],
    applicationProcess: 'Contact district Women and Child Development office or visit wcd.nic.in.',
    officialUrl: 'https://wcd.nic.in/',
    source: 'wcd.nic.in', lastVerified: 'Nov 2026',
  },
];

const CATEGORIES = ['All', 'Scholarship', 'Savings', 'Entrepreneurship', 'Employment', 'Retirement', 'Skill Development', 'Women'];

function EligibilityChecker({ scheme }: { scheme: Scheme }) {
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [checked, setChecked] = useState(false);

  const getResult = () => {
    if (!checked) return null;
    if (scheme.incomeLimit && income && Number(income) > 800000) return 'may_not';
    if (scheme.ageRange === '18–40' && age && (Number(age) < 18 || Number(age) > 40)) return 'may_not';
    if (scheme.ageRange === 'Below 10 (girl child)') return 'more_info';
    return 'may_match';
  };

  const result = getResult();

  return (
    <div style={{ backgroundColor: '#F0F7F4', borderRadius: 12, padding: '16px 20px', marginTop: 16 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#1C1C1E', marginBottom: 12 }}>Check potential eligibility</div>
      <p style={{ fontSize: 12, color: '#6C6C70', marginBottom: 12 }}>This tool gives a rough indication only. Always verify eligibility directly with the official source.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
        <div>
          <label style={{ ...labelStyle, fontSize: 12 }}>Your age</label>
          <input style={{ ...inputStyle, padding: '8px 10px', fontSize: 13 }} type="number" placeholder="e.g. 25" value={age} onChange={e => setAge(e.target.value)} />
        </div>
        <div>
          <label style={{ ...labelStyle, fontSize: 12 }}>Annual income (₹)</label>
          <input style={{ ...inputStyle, padding: '8px 10px', fontSize: 13 }} type="number" placeholder="e.g. 300000" value={income} onChange={e => setIncome(e.target.value)} />
        </div>
      </div>
      <button onClick={() => setChecked(true)} style={{ backgroundColor: P, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
        Check Eligibility
      </button>
      {result && (
        <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, display: 'flex', alignItems: 'flex-start', gap: 8,
          backgroundColor: result === 'may_match' ? '#EBF7F2' : result === 'may_not' ? '#FDE8E8' : '#FEF9EC',
          color: result === 'may_match' ? '#40916C' : result === 'may_not' ? '#D62828' : '#8A6914' }}>
          {result === 'may_match' ? <CheckCircle size={16} /> : result === 'may_not' ? <AlertCircle size={16} /> : <Info size={16} />}
          <span style={{ fontSize: 13, fontWeight: 600 }}>
            {result === 'may_match' && 'Potentially matches — check official website to confirm.'}
            {result === 'may_not' && 'Appears not to match based on the information provided — verify on official website.'}
            {result === 'more_info' && 'More information needed — visit the official website for detailed eligibility.'}
          </span>
        </div>
      )}
    </div>
  );
}

function SchemeCard({ scheme }: { scheme: Scheme }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span style={{ backgroundColor: '#F0F7F4', color: P, borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{scheme.category}</span>
              <span style={{ backgroundColor: '#F5F5F5', color: '#6C6C70', borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>{scheme.level} Govt</span>
              {scheme.state && <span style={{ backgroundColor: '#EBF4F9', color: '#457B9D', borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>{scheme.state}</span>}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: '#1C1C1E', marginBottom: 6 }}>{scheme.name}</h3>
            <p style={{ fontSize: 13, color: '#6C6C70', lineHeight: 1.6 }}>{scheme.description}</p>
          </div>
        </div>

        {scheme.incomeLimit && (
          <div style={{ fontSize: 12, color: '#6C6C70', marginBottom: 8 }}>
            <strong>Income limit:</strong> {scheme.incomeLimit}
          </div>
        )}
        {scheme.ageRange && (
          <div style={{ fontSize: 12, color: '#6C6C70', marginBottom: 10 }}>
            <strong>Age:</strong> {scheme.ageRange}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button onClick={() => setExpanded(e => !e)} style={{ display: 'flex', alignItems: 'center', gap: 5, backgroundColor: 'transparent', border: `1.5px solid ${P}`, color: P, borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            {expanded ? <><ChevronUp size={14} /> Show less</> : <><ChevronDown size={14} /> View details</>}
          </button>
          <a href={scheme.officialUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 5, backgroundColor: P, color: '#fff', borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
            <ExternalLink size={13} /> Official site
          </a>
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: '1px solid #F0EDE8', padding: '20px 24px', backgroundColor: '#FAFAF9' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>Eligibility</div>
              <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 13, color: '#3A3A3C', lineHeight: 1.8 }}>
                {scheme.eligibility.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>Benefits</div>
              <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 13, color: '#3A3A3C', lineHeight: 1.8 }}>
                {scheme.benefits.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>Documents required</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {scheme.documents.map((d, i) => (
                <span key={i} style={{ backgroundColor: '#F0EDE8', color: '#3A3A3C', borderRadius: 100, padding: '4px 10px', fontSize: 12 }}>{d}</span>
              ))}
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1C1C1E', marginBottom: 4 }}>How to apply</div>
            <p style={{ fontSize: 13, color: '#3A3A3C', lineHeight: 1.6, margin: 0 }}>{scheme.applicationProcess}</p>
          </div>
          <div style={{ fontSize: 11, color: '#8D99AE' }}>Source: {scheme.source} · Last verified: {scheme.lastVerified}</div>
          <EligibilityChecker scheme={scheme} />
        </div>
      )}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 13px', borderRadius: 10,
  border: '1.5px solid #E5E7EB', fontSize: 14, color: '#1C1C1E',
  outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', backgroundColor: '#fff',
};
const labelStyle: React.CSSProperties = { display: 'block', fontSize: 13, fontWeight: 600, color: '#3A3A3C', marginBottom: 6 };

export default function SchemesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    let s = SCHEMES;
    if (category !== 'All') s = s.filter(sc => sc.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      s = s.filter(sc => sc.name.toLowerCase().includes(q) || sc.description.toLowerCase().includes(q) || sc.category.toLowerCase().includes(q));
    }
    return s;
  }, [search, category]);

  return (
    <div style={{ fontFamily: 'Manrope, Inter, sans-serif' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1C1C1E', marginBottom: 4, letterSpacing: '-0.5px' }}>Scheme Finder</h1>
        <p style={{ fontSize: 14, color: '#6C6C70' }}>Explore government schemes and check potential eligibility. Always verify details on official websites.</p>
      </div>

      {/* Official links banner */}
      <div style={{ backgroundColor: '#F0F7F4', borderRadius: 12, padding: '14px 18px', marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: P }}>Official sources:</span>
        {[
          { label: 'MyScheme.gov.in', url: 'https://www.myscheme.gov.in/' },
          { label: 'Scholarships.gov.in', url: 'https://scholarships.gov.in/' },
          { label: 'India.gov.in', url: 'https://www.india.gov.in/' },
        ].map(l => (
          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer"
            style={{ fontSize: 13, color: P, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}>
            <ExternalLink size={12} /> {l.label}
          </a>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8, backgroundColor: '#fff', border: '1.5px solid #E5E7EB', borderRadius: 10, padding: '8px 12px' }}>
          <Search size={15} color="#6C6C70" />
          <input style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#1C1C1E', fontFamily: 'inherit', backgroundColor: 'transparent' }}
            placeholder="Search schemes..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select style={{ padding: '8px 12px', borderRadius: 10, border: '1.5px solid #E5E7EB', fontSize: 13, fontWeight: 600, color: '#3A3A3C', backgroundColor: '#fff', cursor: 'pointer', outline: 'none', fontFamily: 'inherit' }}
          value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <p style={{ fontSize: 13, color: '#6C6C70', marginBottom: 16 }}>{filtered.length} scheme{filtered.length !== 1 ? 's' : ''} found</p>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 24px', backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8', color: '#6C6C70' }}>
          <Filter size={28} style={{ marginBottom: 12, opacity: 0.4 }} />
          <p style={{ fontWeight: 600 }}>No schemes match your search</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(scheme => <SchemeCard key={scheme.id} scheme={scheme} />)}
        </div>
      )}

      <div style={{ marginTop: 24, padding: '16px 20px', backgroundColor: '#FBF6EC', borderRadius: 12, fontSize: 12, color: '#8A6914', lineHeight: 1.6 }}>
        <strong>Disclaimer:</strong> Scheme information is sourced from official government websites and is provided for educational purposes. Eligibility conditions, benefit amounts and application processes may change. Always verify current details directly on official government portals before applying. FinPath does not guarantee eligibility or successful applications.
      </div>
    </div>
  );
}
