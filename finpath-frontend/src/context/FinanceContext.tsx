import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Transaction, Budget, Goal, UserProfile } from '../types';
import { generateId } from '../utils/helpers';
import { demoBudgets, demoGoals, demoTransactions, demoUser } from '../data/demoData';

interface FinanceState {
  user: UserProfile | null;
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  isOnboarded: boolean;
}

type FinanceAction =
  | { type: 'SET_USER'; payload: UserProfile }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_BUDGET'; payload: Budget }
  | { type: 'UPDATE_BUDGET'; payload: Budget }
  | { type: 'DELETE_BUDGET'; payload: string }
  | { type: 'ADD_GOAL'; payload: Goal }
  | { type: 'UPDATE_GOAL'; payload: Goal }
  | { type: 'DELETE_GOAL'; payload: string }
  | { type: 'RESET_DEMO' };

const initialState: FinanceState = {
  user: demoUser,
  transactions: demoTransactions,
  budgets: demoBudgets,
  goals: demoGoals,
  isOnboarded: false,
};

function financeReducer(state: FinanceState, action: FinanceAction): FinanceState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isOnboarded: true };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TRANSACTION':
      return { ...state, transactions: state.transactions.map((t) => (t.id === action.payload.id ? action.payload : t)) };
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.payload) };
    case 'ADD_BUDGET':
      return { ...state, budgets: [...state.budgets, action.payload] };
    case 'UPDATE_BUDGET':
      return { ...state, budgets: state.budgets.map((b) => (b.id === action.payload.id ? action.payload : b)) };
    case 'DELETE_BUDGET':
      return { ...state, budgets: state.budgets.filter((b) => b.id !== action.payload) };
    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload] };
    case 'UPDATE_GOAL':
      return { ...state, goals: state.goals.map((g) => (g.id === action.payload.id ? action.payload : g)) };
    case 'DELETE_GOAL':
      return { ...state, goals: state.goals.filter((g) => g.id !== action.payload) };
    case 'RESET_DEMO':
      return { ...initialState, isOnboarded: false };
    default:
      return state;
  }
}

interface FinanceContextValue extends FinanceState {
  dispatch: React.Dispatch<FinanceAction>;
  addTransaction: (t: Omit<Transaction, 'id' | 'createdAt'>) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  addBudget: (b: Omit<Budget, 'id'>) => void;
  updateBudget: (b: Budget) => void;
  deleteBudget: (id: string) => void;
  addGoal: (g: Omit<Goal, 'id' | 'createdAt'>) => void;
  updateGoal: (g: Goal) => void;
  deleteGoal: (id: string) => void;
  setUser: (u: UserProfile) => void;
  resetDemo: () => void;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(financeReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('finpath_state');
      if (saved) return JSON.parse(saved) as FinanceState;
    } catch {}
    return init;
  });

  useEffect(() => {
    localStorage.setItem('finpath_state', JSON.stringify(state));
  }, [state]);

  const addTransaction = (t: Omit<Transaction, 'id' | 'createdAt'>) =>
    dispatch({ type: 'ADD_TRANSACTION', payload: { ...t, id: generateId(), createdAt: new Date().toISOString() } });
  const updateTransaction = (t: Transaction) => dispatch({ type: 'UPDATE_TRANSACTION', payload: t });
  const deleteTransaction = (id: string) => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const addBudget = (b: Omit<Budget, 'id'>) =>
    dispatch({ type: 'ADD_BUDGET', payload: { ...b, id: generateId() } });
  const updateBudget = (b: Budget) => dispatch({ type: 'UPDATE_BUDGET', payload: b });
  const deleteBudget = (id: string) => dispatch({ type: 'DELETE_BUDGET', payload: id });
  const addGoal = (g: Omit<Goal, 'id' | 'createdAt'>) =>
    dispatch({ type: 'ADD_GOAL', payload: { ...g, id: generateId(), createdAt: new Date().toISOString() } });
  const updateGoal = (g: Goal) => dispatch({ type: 'UPDATE_GOAL', payload: g });
  const deleteGoal = (id: string) => dispatch({ type: 'DELETE_GOAL', payload: id });
  const setUser = (u: UserProfile) => dispatch({ type: 'SET_USER', payload: u });
  const resetDemo = () => dispatch({ type: 'RESET_DEMO' });

  return (
    <FinanceContext.Provider
      value={{
        ...state,
        dispatch,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        addBudget,
        updateBudget,
        deleteBudget,
        addGoal,
        updateGoal,
        deleteGoal,
        setUser,
        resetDemo,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
}
