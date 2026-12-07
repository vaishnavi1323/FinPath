import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Target,
  Sparkles,
} from 'lucide-react';

const mobileNav = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/app/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/app/budget', icon: Wallet, label: 'Budget' },
  { to: '/app/goals', icon: Target, label: 'Goals' },
  { to: '/app/ai-guide', icon: Sparkles, label: 'AI' },
];

export default function BottomNav() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-30"
      style={{ height: '64px' }}
    >
      <div className="flex items-center justify-around h-full px-2">
        {mobileNav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                isActive ? '' : 'opacity-50'
              }`
            }
            style={({ isActive }) => ({
              color: isActive ? '#2D6A4F' : '#6C6C70',
            })}
          >
            <Icon size={20} />
            <span style={{ fontSize: '0.65rem', fontWeight: 500 }}>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
