import { AppProvider, useApp } from './context/AppContext';
import Sidebar      from './components/Layout/Sidebar';
import Header       from './components/Layout/Header';
import Dashboard    from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights     from './components/Insights/Insights';
import './styles/globals.css';

function AppContent() {
  const { activeTab } = useApp();
  const pages = { dashboard:Dashboard, transactions:Transactions, insights:Insights };
  const Page  = pages[activeTab] || Dashboard;
  return (
    <div style={{ display:'flex', minHeight:'100vh', fontFamily:'Syne,sans-serif' }}>
      <Sidebar />
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        <Header />
        <main style={{ flex:1, padding:'24px', overflowY:'auto', maxWidth:1400, width:'100%', margin:'0 auto', boxSizing:'border-box' }}>
          <Page />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
