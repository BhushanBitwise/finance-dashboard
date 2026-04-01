import React, { useMemo } from 'react';
import { Lightbulb, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { Transaction } from '../types';

interface InsightsCardProps {
  transactions: Transaction[];
}

export const InsightsCard: React.FC<InsightsCardProps> = ({ transactions }) => {
  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    if (expenses.length === 0) return null;

    // Highest category
    const categoryTotals: Record<string, number> = {};
    expenses.forEach(e => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
    });
    
    const highestCategory = Object.entries(categoryTotals).reduce((a, b) => a[1] > b[1] ? a : b);

    // Monthly comparison (simple current vs all average)
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const currentMonthExpenses = expenses
      .filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
    const averageMonthlyExpense = totalExpense / 12; // Simplified average

    return {
      highestCategory,
      currentMonthExpenses,
      averageMonthlyExpense,
      isOverAverage: currentMonthExpenses > averageMonthlyExpense
    };
  }, [transactions]);

  if (!insights) return null;

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-yellow-300" />
        <h3 className="text-lg font-bold">Financial Insights</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
          <p className="text-blue-100 text-sm mb-1">Highest Spending</p>
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold">{insights.highestCategory[0]}</p>
            <p className="text-lg font-semibold">${insights.highestCategory[1].toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
          <p className="text-blue-100 text-sm mb-1">Monthly Trend</p>
          <div className="flex items-center gap-2">
            {insights.isOverAverage ? (
              <TrendingUp className="w-5 h-5 text-rose-300" />
            ) : (
              <TrendingDown className="w-5 h-5 text-emerald-300" />
            )}
            <p className="text-lg font-semibold">
              {insights.isOverAverage ? 'Over' : 'Under'} average spending
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
          <p className="text-blue-100 text-sm mb-1">Daily Average</p>
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-200" />
            <p className="text-xl font-bold">
              ${(insights.currentMonthExpenses / 30).toFixed(2)} / day
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
