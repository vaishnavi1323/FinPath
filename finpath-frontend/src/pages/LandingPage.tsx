import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, BarChart2, Target, Search, TrendingUp, 
  BookOpen, Sparkles, Shield, CheckCircle, Leaf,
  PieChart, Wallet, Users
} from 'lucide-react';

const s = {
  // Layout
  page: { backgroundColor: '#FAF8F5', minHeight: '100vh', fontFamily: 'Manrope, Inter, sans-serif' },
  container: { maxWidth: 1120, margin: '0 auto', padding: '0 24px' },

  // Nav
  nav: { backgroundColor: '#fff', borderBottom: '1px solid #F0EDE8', position: 'sticky' as const, top: 0, zIndex: 50 },
  navInner: { maxWidth: 1120, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 },
  logo: { display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', cursor: 'pointer', border: 'none', background: 'none' },
  logoIcon: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#2D6A4F', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 20, fontWeight: 700, color: '#2D6A4F' },
  navLinks: { display: 'flex', alignItems: 'center', gap: 8 },

  // Buttons
  btnPrimary: { backgroundColor: '#2D6A4F', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'opacity 0.15s' },
  btnSecondary: { backgroundColor: 'transparent', color: '#2D6A4F', border: '1.5px solid #2D6A4F', borderRadius: 12, padding: '11px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'background 0.15s' },
  btnSmall: { backgroundColor: '#2D6A4F', color: '#fff', border: 'none', borderRadius: 10, padding: '8px 18px', fontSize: 14, fontWeight: 600, cursor: 'pointer' },

  // Hero
  hero: { paddingTop: 80, paddingBottom: 80, textAlign: 'center' as const },
  heroTag: { display: 'inline-flex', alignItems: 'center', gap: 6, backgroundColor: '#D6EDE4', color: '#2D6A4F', borderRadius: 100, padding: '6px 14px', fontSize: 13, fontWeight: 600, marginBottom: 24 },
  heroH1: { fontSize: 56, fontWeight: 800, color: '#1C1C1E', lineHeight: 1.1, marginBottom: 20, letterSpacing: '-1.5px' },
  heroAccent: { color: '#2D6A4F' },
  heroSub: { fontSize: 19, color: '#6C6C70', maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.6 },
  heroBtns: { display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' as const, marginBottom: 48 },

  // Dashboard preview
  dashPreview: { backgroundColor: '#fff', borderRadius: 20, padding: 24, boxShadow: '0 20px 60px -15px rgba(0,0,0,0.12)', maxWidth: 800, margin: '0 auto', border: '1px solid #F0EDE8' },
  previewHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  previewTitle: { fontSize: 16, fontWeight: 700, color: '#1C1C1E' },
  previewCards: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 },
  miniCard: { borderRadius: 12, padding: '14px 16px' },
  miniCardLabel: { fontSize: 11, fontWeight: 600, marginBottom: 4, opacity: 0.75, textTransform: 'uppercase' as const, letterSpacing: 0.5 },
  miniCardValue: { fontSize: 20, fontWeight: 800 },

  // Section
  section: { paddingTop: 80, paddingBottom: 80 },
  sectionTag: { display: 'inline-block', backgroundColor: '#D6EDE4', color: '#2D6A4F', borderRadius: 100, padding: '5px 14px', fontSize: 12, fontWeight: 700, marginBottom: 12, textTransform: 'uppercase' as const, letterSpacing: 1 },
  sectionH2: { fontSize: 40, fontWeight: 800, color: '#1C1C1E', letterSpacing: '-1px', marginBottom: 12 },
  sectionSub: { fontSize: 17, color: '#6C6C70', maxWidth: 520, lineHeight: 1.6 },

  // Feature grid
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginTop: 48 },
  featureCard: { backgroundColor: '#fff', borderRadius: 16, padding: 28, border: '1px solid #F0EDE8', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', transition: 'box-shadow 0.2s' },
  featureIcon: { width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  featureTitle: { fontSize: 17, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 },
  featureDesc: { fontSize: 14, color: '#6C6C70', lineHeight: 1.6 },

  // How it works
  stepsRow: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, marginTop: 48 },
  stepCard: { textAlign: 'center' as const },
  stepNum: { width: 48, height: 48, borderRadius: '50%', backgroundColor: '#2D6A4F', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, margin: '0 auto 16px' },
  stepTitle: { fontSize: 17, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 },
  stepDesc: { fontSize: 14, color: '#6C6C70', lineHeight: 1.6 },

  // CTA section
  ctaSection: { backgroundColor: '#2D6A4F', borderRadius: 24, padding: '60px 48px', textAlign: 'center' as const, margin: '0 0 80px' },
  ctaH2: { fontSize: 36, fontWeight: 800, color: '#fff', marginBottom: 12 },
  ctaSub: { fontSize: 17, color: '#B7E4C7', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' },
  btnLight: { backgroundColor: '#fff', color: '#2D6A4F', border: 'none', borderRadius: 12, padding: '14px 32px', fontSize: 16, fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 },

  // Footer
  footer: { borderTop: '1px solid #F0EDE8', paddingTop: 40, paddingBottom: 40 },
  footerInner: { display: 'flex', flexWrap: 'wrap' as const, justifyContent: 'space-between', gap: 32 },
  footerLinks: { display: 'flex', gap: 24, flexWrap: 'wrap' as const },
  footerLink: { fontSize: 13, color: '#6C6C70', textDecoration: 'none', cursor: 'pointer' },
  footerDisclaimer: { fontSize: 12, color: '#8D99AE', maxWidth: 600, lineHeight: 1.6, marginTop: 24 },
};

const features = [
  { icon: BarChart2, color: '#2D6A4F', bg: '#F0F7F4', title: 'Understand Your Spending', desc: 'Track every rupee with categorized expenses, beautiful charts and spending trends across months.' },
  { icon: Target, color: '#457B9D', bg: '#EBF4F9', title: 'Plan Financial Goals', desc: 'Set savings goals with target dates, track progress and see how close you are to your dreams.' },
  { icon: Search, color: '#7B5EA7', bg: '#F3EFFA', title: 'Discover Government Schemes', desc: 'Explore central and state government schemes you may be eligible for — scholarships, savings, and more.' },
  { icon: TrendingUp, color: '#40916C', bg: '#EBF7F2', title: 'Explore Savings Options', desc: 'Learn about FDs, RDs, PPF, SIPs and more with beginner-friendly explanations and calculators.' },
  { icon: BookOpen, color: '#E76F51', bg: '#FDF1EE', title: 'Build Financial Literacy', desc: 'Read short, practical articles on budgeting, credit, insurance, taxes and building wealth.' },
  { icon: Sparkles, color: '#C9A84C', bg: '#FBF6EC', title: 'AI Financial Guide', desc: 'Ask questions in plain language. Get clear, educational answers about your money and finances.' },
];

const stats = [
  { label: 'Government schemes catalogued', value: '50+' },
  { label: 'Financial calculators', value: '6' },
  { label: 'Learning topics covered', value: '12+' },
  { label: 'Life stages supported', value: '4' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navInner}>
          <button style={s.logo} onClick={() => navigate('/')}>
            <div style={s.logoIcon}>
              <Leaf size={16} color="#fff" />
            </div>
            <span style={s.logoText}>FinPath</span>
          </button>
          <div style={s.navLinks}>
            <button style={{ ...s.btnSmall, backgroundColor: 'transparent', color: '#2D6A4F', border: '1.5px solid #2D6A4F' }} onClick={() => navigate('/app/dashboard')}>
              Explore Demo
            </button>
            <button style={s.btnSmall} onClick={() => navigate('/onboarding')}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ ...s.section, ...s.hero }}>
        <div style={s.container}>
          <div style={s.heroTag}>
            <Leaf size={13} />
            Designed for India
          </div>
          <h1 style={s.heroH1}>
            Your money deserves<br />
            <span style={s.heroAccent}>a plan.</span>
          </h1>
          <p style={s.heroSub}>
            Understand where your money goes. Create realistic budgets. Discover government schemes. Learn to build lasting financial habits — all in one place.
          </p>
          <div style={s.heroBtns}>
            <button style={s.btnPrimary} onClick={() => navigate('/onboarding')}>
              Get Started Free <ArrowRight size={16} />
            </button>
            <button style={s.btnSecondary} onClick={() => navigate('/app/dashboard')}>
              Explore Demo
            </button>
          </div>

          {/* Dashboard preview */}
          <div style={s.dashPreview}>
            <div style={s.previewHeader}>
              <span style={s.previewTitle}>November 2026</span>
              <span style={{ fontSize: 12, color: '#6C6C70', backgroundColor: '#F0F7F4', borderRadius: 100, padding: '4px 10px', fontWeight: 600 }}>Demo Data</span>
            </div>
            <div style={s.previewCards}>
              {[
                { label: 'Income', value: '₹53,000', bg: '#F0F7F4', color: '#2D6A4F' },
                { label: 'Expenses', value: '₹23,900', bg: '#FDF1EE', color: '#E76F51' },
                { label: 'Savings', value: '₹29,100', bg: '#EBF7F2', color: '#40916C' },
                { label: 'Budget Left', value: '₹6,100', bg: '#FBF6EC', color: '#C9A84C' },
              ].map((c) => (
                <div key={c.label} style={{ ...s.miniCard, backgroundColor: c.bg }}>
                  <div style={{ ...s.miniCardLabel, color: c.color }}>{c.label}</div>
                  <div style={{ ...s.miniCardValue, color: c.color }}>{c.value}</div>
                </div>
              ))}
            </div>
            {/* Mini bar chart */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: 80, padding: '0 4px' }}>
              {[
                { month: 'Jun', inc: 45, exp: 32 },
                { month: 'Jul', inc: 48, exp: 38 },
                { month: 'Aug', inc: 45, exp: 29 },
                { month: 'Sep', inc: 45, exp: 35 },
                { month: 'Oct', inc: 45, exp: 31 },
                { month: 'Nov', inc: 53, exp: 24 },
              ].map((d) => (
                <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <div style={{ width: '100%', display: 'flex', gap: 2, alignItems: 'flex-end', height: 60 }}>
                    <div style={{ flex: 1, backgroundColor: '#D6EDE4', borderRadius: '3px 3px 0 0', height: `${d.inc}%` }} />
                    <div style={{ flex: 1, backgroundColor: '#F4A261', borderRadius: '3px 3px 0 0', height: `${d.exp}%`, opacity: 0.7 }} />
                  </div>
                  <span style={{ fontSize: 9, color: '#8D99AE', fontWeight: 600 }}>{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ backgroundColor: '#fff', padding: '48px 0', borderTop: '1px solid #F0EDE8', borderBottom: '1px solid #F0EDE8' }}>
        <div style={s.container}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
            {stats.map((st) => (
              <div key={st.label}>
                <div style={{ fontSize: 36, fontWeight: 800, color: '#2D6A4F', marginBottom: 4 }}>{st.value}</div>
                <div style={{ fontSize: 14, color: '#6C6C70' }}>{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={s.sectionTag}>Everything you need</div>
            <h2 style={s.sectionH2}>One platform for your<br />complete financial picture</h2>
            <p style={{ ...s.sectionSub, margin: '0 auto' }}>Built for students, professionals, families and self-employed individuals across India.</p>
          </div>
          <div style={s.featureGrid}>
            {features.map((f) => (
              <div key={f.title} style={s.featureCard}>
                <div style={{ ...s.featureIcon, backgroundColor: f.bg }}>
                  <f.icon size={22} color={f.color} />
                </div>
                <div style={s.featureTitle}>{f.title}</div>
                <div style={s.featureDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ ...s.section, backgroundColor: '#fff', borderTop: '1px solid #F0EDE8', borderBottom: '1px solid #F0EDE8' }}>
        <div style={s.container}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={s.sectionTag}>Simple process</div>
            <h2 style={s.sectionH2}>How FinPath works</h2>
            <p style={{ ...s.sectionSub, margin: '0 auto' }}>Getting started takes under 2 minutes. No bank login required.</p>
          </div>
          <div style={s.stepsRow}>
            {[
              { n: '1', icon: Users, title: 'Choose your life stage', desc: 'Tell us if you are a student, working professional, running a family, or self-employed. Your experience adapts accordingly.' },
              { n: '2', icon: PieChart, title: 'Understand your money', desc: 'Add your income and expenses. See beautiful charts showing exactly where your money goes each month.' },
              { n: '3', icon: Wallet, title: 'Build a financial plan', desc: 'Set budgets, create savings goals, discover schemes you may qualify for and learn about financial products.' },
            ].map((step) => (
              <div key={step.n} style={step.n === '2' ? { ...s.stepCard, padding: '32px 24px', backgroundColor: '#F0F7F4', borderRadius: 20 } : s.stepCard}>
                <div style={s.stepNum}>{step.n}</div>
                <div style={s.stepTitle}>{step.title}</div>
                <div style={s.stepDesc}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST / PRIVACY */}
      <section style={s.section}>
        <div style={s.container}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: Shield, title: 'Privacy first', desc: 'FinPath does not connect to your bank. No Aadhaar, no PAN, no bank credentials. Your data stays on your device.' },
              { icon: CheckCircle, title: 'Verified scheme data', desc: 'Government scheme information is sourced from official websites. We clearly mark when data needs verification.' },
              { icon: BookOpen, title: 'Education, not advice', desc: 'FinPath provides financial education, not personalized investment advice. All calculations clearly state their assumptions.' },
            ].map((t) => (
              <div key={t.title} style={{ display: 'flex', gap: 16, padding: '24px', backgroundColor: '#fff', borderRadius: 16, border: '1px solid #F0EDE8' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: '#F0F7F4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <t.icon size={18} color="#2D6A4F" />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1C1C1E', marginBottom: 4 }}>{t.title}</div>
                  <div style={{ fontSize: 13, color: '#6C6C70', lineHeight: 1.6 }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ ...s.ctaSection, maxWidth: 1120, margin: '0 auto 0' }}>
          <h2 style={s.ctaH2}>Start your financial journey today</h2>
          <p style={s.ctaSub}>
            Join thousands of Indians taking control of their money with FinPath.
            Free, private, and built for you.
          </p>
          <button style={s.btnLight} onClick={() => navigate('/onboarding')}>
            Get Started Free <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={s.footer}>
        <div style={s.container}>
          <div style={s.footerInner}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, backgroundColor: '#2D6A4F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Leaf size={12} color="#fff" />
                </div>
                <span style={{ fontWeight: 700, color: '#2D6A4F', fontSize: 15 }}>FinPath</span>
              </div>
              <p style={{ fontSize: 13, color: '#6C6C70', maxWidth: 240, lineHeight: 1.5 }}>
                Personal finance education and planning for India.
              </p>
            </div>
            <div style={s.footerLinks}>
              <button style={{ ...s.footerLink, background: 'none', border: 'none', padding: 0, fontFamily: 'inherit' }} onClick={() => navigate('/app/settings')}>Privacy Policy</button>
              <button style={{ ...s.footerLink, background: 'none', border: 'none', padding: 0, fontFamily: 'inherit' }} onClick={() => navigate('/app/settings')}>Disclaimer</button>
              <button style={{ ...s.footerLink, background: 'none', border: 'none', padding: 0, fontFamily: 'inherit' }} onClick={() => navigate('/app/learn')}>Financial Education</button>
              <button style={{ ...s.footerLink, background: 'none', border: 'none', padding: 0, fontFamily: 'inherit' }} onClick={() => navigate('/app/schemes')}>Scheme Finder</button>
            </div>
          </div>
          <p style={s.footerDisclaimer}>
            <strong>Disclaimer:</strong> FinPath is a financial education platform. It does not provide personalized financial advice. All calculators and projections are illustrative only. Government scheme information is sourced from official websites and is subject to change. Always verify eligibility directly with official government sources. FinPath does not connect to any bank account or store sensitive financial identifiers.
          </p>
        </div>
      </footer>
    </div>
  );
}
