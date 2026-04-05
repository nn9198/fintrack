import SummaryCards     from './SummaryCards';
import BalanceTrend     from './BalanceTrend';
import SpendingBreakdown from './SpendingBreakdown';
import { useApp }       from '../../context/AppContext';
import { formatCurrency, formatShortDate } from '../../utils/formatters';
import { CATEGORIES }   from '../../data/mockData';

export default function Dashboard() {
  const { transactions, setActiveTab, stats } = useApp();
  const recent = [...transactions].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,6);

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:18 }}>

      {/* Top row: stats + charts */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:18, alignItems:'start' }}>
        <SummaryCards />
        <div style={{ display:'grid', gridTemplateColumns:'3fr 2fr', gap:18, height:'100%' }}>
          <BalanceTrend />
          <SpendingBreakdown />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="glass-static" style={{ padding:'24px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
          <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)' }}>Recent Activity</p>
          <button onClick={() => setActiveTab('transactions')}
            style={{ fontSize:11, color:'var(--gold)', fontWeight:700, letterSpacing:'0.05em', textTransform:'uppercase', background:'none', border:'none', cursor:'pointer', opacity:0.85 }}
            onMouseEnter={e=>e.currentTarget.style.opacity=1}
            onMouseLeave={e=>e.currentTarget.style.opacity=0.85}>
            View all →
          </button>
        </div>

        <div className="gold-line" style={{ marginBottom:6 }} />

        <div>
          {recent.length === 0 ? (
            <p style={{ textAlign:'center', color:'var(--text-faint)', padding:'40px 0', fontSize:13 }}>No transactions yet</p>
          ) : recent.map(t => {
            const cat = CATEGORIES[t.category] || {};
            return (
              <div key={t.id} className="tx-row">
                {/* Icon */}
                <div style={{
                  width:40, height:40, borderRadius:12, flexShrink:0,
                  background:`${cat.color || '#999'}18`,
                  border:`1px solid ${cat.color || '#999'}28`,
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:18,
                }}>
                  {cat.icon || '💳'}
                </div>

                {/* Description */}
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:13, fontWeight:600, color:'var(--text-primary)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{t.description}</p>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:3 }}>
                    <span style={{ fontSize:10, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase', padding:'2px 8px', borderRadius:99, background:`${cat.color || '#999'}18`, color:cat.color || '#999' }}>{t.category}</span>
                    <span style={{ fontSize:11, color:'var(--text-faint)' }}>{formatShortDate(t.date)}</span>
                  </div>
                </div>

                {/* Amount */}
                <p className="num" style={{ fontSize:14, fontWeight:500, flexShrink:0, color: t.type==='income' ? 'var(--green)' : 'var(--red)' }}>
                  {t.type==='income' ? '+' : '−'}{formatCurrency(t.amount, true)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
