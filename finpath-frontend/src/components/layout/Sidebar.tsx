import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  Search,
  TrendingUp,
  Calculator,
  BookOpen,
  Sparkles,
  Settings,
  Leaf,
  LogOut,
} from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

const navItems = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/transactions', icon: ArrowLeftRight, label: 'My Transactions' },
  { to: '/app/budget', icon: Wallet, label: 'Budget Planner' },
  { to: '/app/goals', icon: Target, label: 'Savings Goals' },
  { to: '/app/schemes', icon: Search, label: 'Scheme Finder' },
  { to: '/app/grow', icon: TrendingUp, label: 'Grow Your Money' },
  { to: '/app/calculators', icon: Calculator, label: 'Calculators' },
  { to: '/app/learn', icon: BookOpen, label: 'Learn' },
  { to: '/app/ai-guide', icon: Sparkles, label: 'AI Guide' },
];

export default function Sidebar() {
  const { user, resetDemo } = useFinance();
  const navigate = useNavigate();

  const handleReset = () => {
    if (confirm('Reset demo data? This will restore all original sample data.')) {
      resetDemo();
    }
  };

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 flex-col z-30">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2D6A4F' }}>
            <Leaf size={16} className="text-white" />
          </div>
          <span className="text-xl font-bold" style={{ color: '#2D6A4F' }}>FinPath</span>
        </button>
      </div>

      {/* User pill */}
      {user && (
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl" style={{ backgroundColor: '#F0F7F4' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0" style={{ backgroundColor: '#2D6A4F' }}>
              {(user.name ?? 'D')[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: '#1C1C1E' }}>{user.name ?? 'Demo User'}</p>
              <p className="text-xs capitalize" style={{ color: '#6C6C70' }}>{user.lifeStage.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'text-white shadow-sm'
                  : 'hover:bg-gray-50'
              }`
            }
            style={({ isActive }) =>
              isActive ? { backgroundColor: '#2D6A4F', color: '#fff' } : { color: '#3A3A3C' }
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-3 border-t border-gray-100 space-y-0.5">
        <NavLink
          to="/app/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive ? 'text-white' : 'hover:bg-gray-50'
            }`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: '#2D6A4F', color: '#fff' } : { color: '#3A3A3C' }
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>
        <button
          onClick={handleReset}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-red-50 transition-all"
          style={{ color: '#D62828' }}
        >
          <LogOut size={18} />
          Reset Demo
        </button>
      </div>

      {/* Demo badge */}
      <div className="px-4 pb-4">
        <div className="rounded-xl px-3 py-2 text-center" style={{ backgroundColor: '#F0F7F4' }}>
          <p className="text-xs font-medium" style={{ color: '#2D6A4F' }}>Demo Mode</p>
          <p className="text-xs" style={{ color: '#6C6C70' }}>Sample data loaded</p>
        </div>
      </div>
    </aside>
  );
}
