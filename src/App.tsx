import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Plus, 
  Moon, 
  Sun, 
  Shield, 
  Eye, 
  BarChart3,
  TrendingUp,
  CreditCard,
  Menu,
  X
} from 'lucide-react';
import { useDashboardData } from './hooks/useDashboardData';
import { StatCard } from './components/StatCard';
import { FinancialCharts } from './components/FinancialCharts';
import { TransactionList } from './components/TransactionList';
import { AddTransactionModal } from './components/AddTransactionModal';
import { InsightsCard } from './components/InsightsCard';

const App: React.FC = () => {
  const {
    filteredTransactions,
    stats,
    spendingByCategory,
    role,
    setRole,
    searchTerm,
    setSearchTerm,
    filterCategory,
    setFilterCategory,
    addTransaction,
    deleteTransaction,
    isDarkMode,
    toggleDarkMode,
    transactions
  } = useDashboardData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900 dark:text-white">FinanceFlow</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600 dark:text-slate-300">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex h-full">
        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-0 left-0 z-40 w-64 h-screen transition-transform 
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700
        `}>
          <div className="p-6">
            <div className="hidden lg:flex items-center gap-2 mb-8">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">FinanceFlow</span>
            </div>

            <nav className="space-y-2">
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 rounded-xl font-medium">
                <BarChart3 className="w-5 h-5" /> Dashboard
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl font-medium transition-colors">
                <CreditCard className="w-5 h-5" /> Accounts
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl font-medium transition-colors">
                <TrendingUp className="w-5 h-5" /> Investments
              </a>
            </nav>

            <div className="mt-auto pt-10 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-4">Role Settings</p>
              <div className="flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-900 rounded-xl">
                <div className="flex items-center gap-2">
                  {role === 'admin' ? <Shield className="w-4 h-4 text-emerald-500" /> : <Eye className="w-4 h-4 text-blue-500" />}
                  <span className="text-sm font-medium dark:text-white capitalize">{role}</span>
                </div>
                <button 
                  onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')}
                  className="text-xs text-blue-600 font-bold hover:underline"
                >
                  Switch
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">Overview</h1>
              <p className="text-slate-500 dark:text-slate-400">Welcome back, here's what's happening with your money.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={toggleDarkMode}
                className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {role === 'admin' && (
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all"
                >
                  <Plus className="w-5 h-5" /> Add New
                </button>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard 
              title="Total Balance" 
              value={stats.totalBalance} 
              icon={Wallet} 
              color="bg-blue-600" 
            />
            <StatCard 
              title="Total Income" 
              value={stats.totalIncome} 
              icon={ArrowUpCircle} 
              color="bg-emerald-600" 
            />
            <StatCard 
              title="Total Expenses" 
              value={stats.totalExpenses} 
              icon={ArrowDownCircle} 
              color="bg-rose-600" 
            />
          </div>

          {/* Insights Section */}
          <InsightsCard transactions={transactions} />

          {/* Charts Section */}
          <FinancialCharts 
            transactions={transactions} 
            spendingByCategory={spendingByCategory} 
          />

          {/* Transactions List */}
          <TransactionList 
            transactions={filteredTransactions}
            role={role}
            onDelete={deleteTransaction}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
          />
        </main>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  );
};

export default App;
