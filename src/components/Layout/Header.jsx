import { useApp } from '../../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Shield, Eye, Download, Moon, Sun, TrendingUp } from 'lucide-react';

const PAGES = {
  dashboard:    { label:'Dashboard',    icon:LayoutDashboard },
  transactions: { label:'Transactions', icon:ArrowLeftRight  },
  insights:     { label:'Insights',     icon:Lightbulb       },
};

export default function Header() {
  const { activeTab, setActiveTab, role, setRole, darkMode, toggleDark, transactions } = useApp();
  const page = PAGES[activeTab];

  const exportCSV = () => {
    const header = 'Date,Description,Category,Type,Amount\n';
    const rows = transactions.map(t => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`).join('\n');
    const blob = new Blob([header + rows], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'fintrack-export.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header style={{
      position:'sticky', top:0, zIndex:30,
      background:'rgba(5,11,24,0.85)', backdropFilter:'blur(20px)',
      borderBottom:'1px solid rgba(201,168,76,0.1)',
      padding:'0 20px', height:60,
      display:'flex', alignItems:'center', justifyContent:'space-between', gap:16,
    }}>

      {/* Left — mobile logo + page title */}
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        {/* Mobile logo */}
        <div className="md:hidden" style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#C9A84C,#E8C97E)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <TrendingUp size={14} color="#080F20" strokeWidth={2.5} />
          </div>
        </div>

        {/* Mobile nav tabs */}
        <div className="flex md:hidden" style={{ gap:2 }}>
          {Object.entries(PAGES).map(([id, { icon:Icon }]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              padding:'6px 8px', borderRadius:8, border:'none', cursor:'pointer',
              background: activeTab === id ? 'rgba(201,168,76,0.15)' : 'transparent',
              color: activeTab === id ? 'var(--gold-light)' : 'var(--text-muted)',
              transition:'all 0.15s',
            }}>
              <Icon size={16} />
            </button>
          ))}
        </div>

        {/* Desktop page title */}
        <div className="hidden md:flex" style={{ alignItems:'center', gap:10 }}>
          <div style={{ width:1, height:20, background:'rgba(201,168,76,0.2)' }} />
          <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)' }}>
            {page.label}
          </p>
        </div>
      </div>

      {/* Right */}
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        {/* Role toggle */}
        <div className="role-toggle">
          <button onClick={() => setRole('viewer')} className={`role-btn ${role==='viewer' ? 'active' : ''}`}>
            <Eye size={11} />
            <span className="hidden sm:inline">Viewer</span>
          </button>
          <button onClick={() => setRole('admin')} className={`role-btn ${role==='admin' ? 'active' : ''}`}>
            <Shield size={11} />
            <span className="hidden sm:inline">Admin</span>
          </button>
        </div>

        {/* Export */}
        <button onClick={exportCSV} title="Export CSV" style={{
          padding:'8px', borderRadius:8, border:'1px solid var(--border-soft)',
          background:'transparent', color:'var(--text-muted)', cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'all 0.15s',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-primary)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border-soft)'; e.currentTarget.style.color='var(--text-muted)'; }}>
          <Download size={15} />
        </button>
      </div>
    </header>
  );
}
