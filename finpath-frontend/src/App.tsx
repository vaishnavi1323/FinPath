import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import BudgetPage from './pages/BudgetPage';
import GoalsPage from './pages/GoalsPage';
import SchemesPage from './pages/SchemesPage';
import GrowPage from './pages/GrowPage';
import CalculatorsPage from './pages/CalculatorsPage';
import LearnPage from './pages/LearnPage';
import AIGuidePage from './pages/AIGuidePage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <FinanceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/app" element={<Layout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="budget" element={<BudgetPage />} />
            <Route path="goals" element={<GoalsPage />} />
            <Route path="schemes" element={<SchemesPage />} />
            <Route path="grow" element={<GrowPage />} />
            <Route path="calculators" element={<CalculatorsPage />} />
            <Route path="learn" element={<LearnPage />} />
            <Route path="ai-guide" element={<AIGuidePage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </FinanceProvider>
  );
}
