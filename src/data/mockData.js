export const CATEGORIES = {
  Food:          { color: '#f97316', icon: '🍔' },
  Transport:     { color: '#06b6d4', icon: '🚗' },
  Entertainment: { color: '#ec4899', icon: '🎮' },
  Utilities:     { color: '#eab308', icon: '⚡' },
  Health:        { color: '#10b981', icon: '💊' },
  Shopping:      { color: '#8b5cf6', icon: '🛍️' },
  Salary:        { color: '#22c55e', icon: '💼' },
  Freelance:     { color: '#3b82f6', icon: '💻' },
  Investment:    { color: '#a855f7', icon: '📈' },
};

export const EXPENSE_CATEGORIES = ['Food','Transport','Entertainment','Utilities','Health','Shopping'];
export const INCOME_CATEGORIES  = ['Salary','Freelance','Investment'];

export const generateTransactions = () => [
  // January
  { id: 1,  date:'2024-01-03', description:'Monthly Salary',      amount:5500, category:'Salary',        type:'income'  },
  { id: 2,  date:'2024-01-05', description:'Electricity Bill',    amount:120,  category:'Utilities',      type:'expense' },
  { id: 3,  date:'2024-01-07', description:'Grocery Shopping',    amount:230,  category:'Food',           type:'expense' },
  { id: 4,  date:'2024-01-10', description:'Netflix + Spotify',   amount:28,   category:'Entertainment',  type:'expense' },
  { id: 5,  date:'2024-01-12', description:'Freelance Project',   amount:1200, category:'Freelance',      type:'income'  },
  { id: 6,  date:'2024-01-15', description:'Uber Rides',          amount:65,   category:'Transport',      type:'expense' },
  { id: 7,  date:'2024-01-18', description:'Doctor Checkup',      amount:150,  category:'Health',         type:'expense' },
  { id: 8,  date:'2024-01-20', description:'Online Shopping',     amount:340,  category:'Shopping',       type:'expense' },
  { id: 9,  date:'2024-01-22', description:'Restaurant Dinner',   amount:95,   category:'Food',           type:'expense' },
  { id: 10, date:'2024-01-25', description:'Stock Dividend',      amount:210,  category:'Investment',     type:'income'  },
  { id: 11, date:'2024-01-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
  { id: 12, date:'2024-01-30', description:'Gym Membership',      amount:45,   category:'Health',         type:'expense' },
  // February
  { id: 13, date:'2024-02-01', description:'Monthly Salary',      amount:5500, category:'Salary',        type:'income'  },
  { id: 14, date:'2024-02-03', description:'Grocery Shopping',    amount:195,  category:'Food',           type:'expense' },
  { id: 15, date:'2024-02-06', description:'Valentine Dinner',    amount:180,  category:'Food',           type:'expense' },
  { id: 16, date:'2024-02-08', description:'Freelance Design',    amount:850,  category:'Freelance',      type:'income'  },
  { id: 17, date:'2024-02-10', description:'Bus Pass',            amount:40,   category:'Transport',      type:'expense' },
  { id: 18, date:'2024-02-12', description:'Movie Tickets',       amount:55,   category:'Entertainment',  type:'expense' },
  { id: 19, date:'2024-02-14', description:'Electricity Bill',    amount:115,  category:'Utilities',      type:'expense' },
  { id: 20, date:'2024-02-16', description:'New Shoes',           amount:220,  category:'Shopping',       type:'expense' },
  { id: 21, date:'2024-02-20', description:'Pharmacy',            amount:78,   category:'Health',         type:'expense' },
  { id: 22, date:'2024-02-22', description:'Stock Dividend',      amount:210,  category:'Investment',     type:'income'  },
  { id: 23, date:'2024-02-25', description:'Spotify Premium',     amount:10,   category:'Entertainment',  type:'expense' },
  { id: 24, date:'2024-02-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
  // March
  { id: 25, date:'2024-03-01', description:'Monthly Salary',      amount:5500, category:'Salary',        type:'income'  },
  { id: 26, date:'2024-03-04', description:'Grocery Shopping',    amount:270,  category:'Food',           type:'expense' },
  { id: 27, date:'2024-03-07', description:'Concert Tickets',     amount:130,  category:'Entertainment',  type:'expense' },
  { id: 28, date:'2024-03-09', description:'Freelance Project',   amount:1500, category:'Freelance',      type:'income'  },
  { id: 29, date:'2024-03-12', description:'Car Fuel',            amount:85,   category:'Transport',      type:'expense' },
  { id: 30, date:'2024-03-14', description:'Electricity Bill',    amount:105,  category:'Utilities',      type:'expense' },
  { id: 31, date:'2024-03-16', description:'Amazon Shopping',     amount:460,  category:'Shopping',       type:'expense' },
  { id: 32, date:'2024-03-18', description:'Restaurant Lunch',    amount:72,   category:'Food',           type:'expense' },
  { id: 33, date:'2024-03-20', description:'Investment Return',   amount:320,  category:'Investment',     type:'income'  },
  { id: 34, date:'2024-03-22', description:'Gym Membership',      amount:45,   category:'Health',         type:'expense' },
  { id: 35, date:'2024-03-25', description:'Dental Visit',        amount:200,  category:'Health',         type:'expense' },
  { id: 36, date:'2024-03-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
  // April
  { id: 37, date:'2024-04-01', description:'Monthly Salary',      amount:5500, category:'Salary',        type:'income'  },
  { id: 38, date:'2024-04-03', description:'Grocery Shopping',    amount:215,  category:'Food',           type:'expense' },
  { id: 39, date:'2024-04-05', description:'Netflix Subscription',amount:18,   category:'Entertainment',  type:'expense' },
  { id: 40, date:'2024-04-08', description:'Freelance Consulting',amount:950,  category:'Freelance',      type:'income'  },
  { id: 41, date:'2024-04-10', description:'Metro Pass',          amount:35,   category:'Transport',      type:'expense' },
  { id: 42, date:'2024-04-12', description:'Electricity Bill',    amount:98,   category:'Utilities',      type:'expense' },
  { id: 43, date:'2024-04-15', description:'Clothing Shopping',   amount:310,  category:'Shopping',       type:'expense' },
  { id: 44, date:'2024-04-18', description:'Stock Dividend',      amount:210,  category:'Investment',     type:'income'  },
  { id: 45, date:'2024-04-20', description:'Takeaway Food',       amount:88,   category:'Food',           type:'expense' },
  { id: 46, date:'2024-04-22', description:'Pharmacy',            amount:55,   category:'Health',         type:'expense' },
  { id: 47, date:'2024-04-25', description:'Game Purchase',       amount:65,   category:'Entertainment',  type:'expense' },
  { id: 48, date:'2024-04-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
  // May
  { id: 49, date:'2024-05-01', description:'Monthly Salary',      amount:5500, category:'Salary',        type:'income'  },
  { id: 50, date:'2024-05-03', description:'Grocery Shopping',    amount:255,  category:'Food',           type:'expense' },
  { id: 51, date:'2024-05-05', description:'Freelance Project',   amount:2000, category:'Freelance',      type:'income'  },
  { id: 52, date:'2024-05-08', description:'Car Service',         amount:280,  category:'Transport',      type:'expense' },
  { id: 53, date:'2024-05-10', description:'Electricity Bill',    amount:110,  category:'Utilities',      type:'expense' },
  { id: 54, date:'2024-05-12', description:'Summer Clothing',     amount:390,  category:'Shopping',       type:'expense' },
  { id: 55, date:'2024-05-15', description:'Concert Event',       amount:95,   category:'Entertainment',  type:'expense' },
  { id: 56, date:'2024-05-18', description:'Investment Return',   amount:450,  category:'Investment',     type:'income'  },
  { id: 57, date:'2024-05-20', description:'Restaurant Birthday', amount:145,  category:'Food',           type:'expense' },
  { id: 58, date:'2024-05-22', description:'Gym Membership',      amount:45,   category:'Health',         type:'expense' },
  { id: 59, date:'2024-05-25', description:'Online Course',       amount:99,   category:'Entertainment',  type:'expense' },
  { id: 60, date:'2024-05-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
  // June
  { id: 61, date:'2024-06-01', description:'Monthly Salary',      amount:5800, category:'Salary',        type:'income'  },
  { id: 62, date:'2024-06-03', description:'Grocery Shopping',    amount:240,  category:'Food',           type:'expense' },
  { id: 63, date:'2024-06-05', description:'Freelance Design',    amount:1100, category:'Freelance',      type:'income'  },
  { id: 64, date:'2024-06-08', description:'Taxi Rides',          amount:75,   category:'Transport',      type:'expense' },
  { id: 65, date:'2024-06-10', description:'Electricity Bill',    amount:130,  category:'Utilities',      type:'expense' },
  { id: 66, date:'2024-06-12', description:'Tech Gadget',         amount:520,  category:'Shopping',       type:'expense' },
  { id: 67, date:'2024-06-15', description:'Summer Festival',     amount:175,  category:'Entertainment',  type:'expense' },
  { id: 68, date:'2024-06-18', description:'Stock Dividend',      amount:250,  category:'Investment',     type:'income'  },
  { id: 69, date:'2024-06-20', description:'Lunch Meetings',      amount:110,  category:'Food',           type:'expense' },
  { id: 70, date:'2024-06-22', description:'Health Insurance',    amount:200,  category:'Health',         type:'expense' },
  { id: 71, date:'2024-06-25', description:'Streaming Services',  amount:38,   category:'Entertainment',  type:'expense' },
  { id: 72, date:'2024-06-28', description:'Internet Bill',       amount:60,   category:'Utilities',      type:'expense' },
];

export const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun'];

export const computeMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach(t => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    if (!months[key]) months[key] = { income:0, expense:0, label: MONTH_LABELS[d.getMonth()] };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expense += t.amount;
  });
  return Object.values(months).map(m => ({ ...m, net: m.income - m.expense }));
};

export const computeCategoryData = (transactions) => {
  const cats = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    if (!cats[t.category]) cats[t.category] = { name:t.category, value:0, color: CATEGORIES[t.category]?.color || '#999' };
    cats[t.category].value += t.amount;
  });
  return Object.values(cats).sort((a,b) => b.value - a.value);
};
