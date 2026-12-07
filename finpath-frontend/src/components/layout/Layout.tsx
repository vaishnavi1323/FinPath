import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FAF8F5' }}>
      <Sidebar />
      <main className="flex-1 md:ml-64 pb-20 md:pb-0 min-w-0">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
