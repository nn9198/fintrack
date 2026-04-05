import { useApp } from '../../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp, RotateCcw, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const NAV = [
  { id:'dashboard',    label:'Dashboard',    icon:LayoutDashboard },
  { id:'transactions', label:'Transactions', icon:ArrowLeftRight  },
  { id:'insights',     label:'Insights',     icon:Lightbulb       },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, resetData, stats } = useApp();

  return (
    <aside style={{
      width:'232px', flexShrink:0, height:'100vh', position:'sticky', top:0,
      background:'rgba(5,11,24,0.95)', backdropFilter:'blur(20px)',
      borderRight:'1px solid rgba(201,168,76,0.12)',
      display:'flex', flexDirection:'column', padding:'24px 14px', gap:'6px',
    }} className="hidden md:flex">

      {/* Logo */}
      <div style={{ display:'flex', alignItems:'center', gap:'10px', padding:'4px 10px', marginBottom:'28px' }}>
        <div style={{
          width:34, height:34, borderRadius:10,
          background:'linear-gradient(135deg,#C9A84C,#E8C97E)',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 4px 16px rgba(201,168,76,0.35)',
        }}>
          <TrendingUp size={17} color="#080F20" strokeWidth={2.5} />
        </div>
        <div>
          <p className="font-display" style={{ fontSize:19, color:'var(--text-primary)', lineHeight:1 }}>FinTrack</p>
          <p style={{ fontSize:10, color:'var(--gold)', letterSpacing:'0.1em', textTransform:'uppercase', fontWeight:700, marginTop:1 }}>Pro</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display:'flex', flexDirection:'column', gap:'3px', flex:1 }}>
        <p style={{ fontSize:10, color:'var(--text-faint)', letterSpacing:'0.1em', textTransform:'uppercase', fontWeight:700, padding:'0 14px', marginBottom:6 }}>Menu</p>
        {NAV.map(({ id, label, icon:Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`nav-item ${activeTab === id ? 'active' : ''}`}>
            <Icon size={15} />
            <span style={{ flex:1 }}>{label}</span>
            {activeTab === id && <ChevronRight size={13} style={{ opacity:0.5 }} />}
          </button>
        ))}
      </nav>

      {/* Balance card */}
      <div style={{
        margin:'0 2px', padding:'16px', borderRadius:16,
        background:'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(201,168,76,0.04) 100%)',
        border:'1px solid rgba(201,168,76,0.22)',
        marginBottom:10,
      }}>
        <p style={{ fontSize:10, color:'var(--gold)', letterSpacing:'0.08em', textTransform:'uppercase', fontWeight:700, marginBottom:8 }}>Net Balance</p>
        <p className="num" style={{ fontSize:22, fontWeight:500, color: stats.balance >= 0 ? 'var(--green)' : 'var(--red)', lineHeight:1 }}>
          {stats.balance >= 0 ? '+' : ''}{formatCurrency(stats.balance, true)}
        </p>
        <div style={{ marginTop:10, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <p style={{ fontSize:11, color:'var(--text-muted)' }}>Savings rate</p>
          <p className="num" style={{ fontSize:12, color:'var(--gold-light)', fontWeight:500 }}>{stats.savingsRate}%</p>
        </div>
        <div style={{ marginTop:6, height:3, background:'rgba(255,255,255,0.07)', borderRadius:99, overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${Math.min(stats.savingsRate, 100)}%`, background:'linear-gradient(90deg,var(--gold),var(--gold-light))', borderRadius:99 }} />
        </div>
      </div>

      {/* Reset */}
      <button onClick={resetData} className="btn-ghost" style={{ fontSize:11, padding:'8px 12px', gap:6 }}>
        <RotateCcw size={12} /> Reset demo data
      </button>
    </aside>
  );
}
