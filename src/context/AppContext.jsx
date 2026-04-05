import { createContext, useContext, useState, useMemo } from 'react';
import { generateTransactions } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage('fintrack-transactions', generateTransactions());
  const [role, setRole] = useState('admin');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    sortBy: 'date-desc',
  });

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type !== 'all') result = result.filter(t => t.type === filters.type);
    if (filters.category !== 'all') result = result.filter(t => t.category === filters.category);

    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-desc':   return new Date(b.date) - new Date(a.date);
        case 'date-asc':    return new Date(a.date) - new Date(b.date);
        case 'amount-desc': return b.amount - a.amount;
        case 'amount-asc':  return a.amount - b.amount;
        default:            return 0;
      }
    });
    return result;
  }, [transactions, filters]);

  const stats = useMemo(() => {
    const totalIncome   = transactions.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const balance       = totalIncome - totalExpenses;
    const savingsRate   = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : '0.0';
    return { totalIncome, totalExpenses, balance, savingsRate };
  }, [transactions]);

  const addTransaction = (t) => {
    const newT = { ...t, id: Date.now(), amount: parseFloat(t.amount) };
    setTransactions(prev => [newT, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const toggleDark = () => {
    setDarkMode(d => {
      const next = !d;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  };

  const resetData = () => setTransactions(generateTransactions());

  return (
    <AppContext.Provider value={{
      transactions, filteredTransactions, stats,
      role, setRole, darkMode, toggleDark,
      activeTab, setActiveTab,
      filters, setFilters,
      addTransaction, deleteTransaction, resetData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
