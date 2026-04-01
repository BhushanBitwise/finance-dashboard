export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
}

export type Role = 'admin' | 'viewer';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-03-01', amount: 2500, category: 'Salary', description: 'Monthly Salary', type: 'income' },
  { id: '2', date: '2024-03-02', amount: 50, category: 'Food', description: 'Lunch at Cafe', type: 'expense' },
  { id: '3', date: '2024-03-03', amount: 120, category: 'Shopping', description: 'New Shoes', type: 'expense' },
  { id: '4', date: '2024-03-04', amount: 45, category: 'Transport', description: 'Uber Ride', type: 'expense' },
  { id: '5', date: '2024-03-05', amount: 300, category: 'Freelance', description: 'Logo Design Project', type: 'income' },
  { id: '6', date: '2024-03-06', amount: 80, category: 'Entertainment', description: 'Movie Night', type: 'expense' },
  { id: '7', date: '2024-03-07', amount: 150, category: 'Utilities', description: 'Electricity Bill', type: 'expense' },
  { id: '8', date: '2024-03-08', amount: 60, category: 'Food', description: 'Grocery Store', type: 'expense' },
];

export const CATEGORIES = ['Salary', 'Food', 'Shopping', 'Transport', 'Freelance', 'Entertainment', 'Utilities', 'Investment'];
