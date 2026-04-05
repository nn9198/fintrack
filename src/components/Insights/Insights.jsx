import { useApp } from '../../context/AppContext';
import { computeMonthlyData, computeCategoryData, CATEGORIES } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Star, Target, AlertCircle } from 'lucide-react';

function KpiCard({ icon:Icon, title, value, sub, color }) {
  return (
    <div className="glass" style={{ padding:'20px 22px', borderColor:`${color}28`, position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-24, right:-24, width:80, height:80, borderRadius:'50%', background:`${color}18`, filter:'blur(24px)', pointerEvents:'none' }} />
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12, position:'relative' }}>
        <div style={{ width:28, height:28, borderRadius:8, background:`${color}18`, border:`1px solid ${color}28`, display:'flex', alignItems:'center', justifyContent:'center', color }}>
          <Icon size={13} />
        </div>
        <p style={{ fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.07em', textTransform:'uppercase' }}>{title}</p>
      </div>
      <p className="font-display" style={{ fontSize:20, color:'var(--text-primary)', lineHeight:1, position:'relative' }}>{value}</p>
      {sub && <p style={{ fontSize:11, color:'var(--text-faint)', marginTop:5, position:'relative' }}>{sub}</p>}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontWeight:700, color:'var(--gold-light)', fontSize:12, textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:6 }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:16, marginTop:3 }}>
          <span style={{ color:'var(--text-muted)', fontSize:12 }}>{p.name}</span>
          <span className="num" style={{ color:p.color, fontSize:13 }}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function Insights() {
  const { transactions } = useApp();
  const monthly  = computeMonthlyData(transactions);
  const catData  = computeCategoryData(transactions);
  const totalExp = catData.reduce((s,c) => s+c.value, 0);
  const totalInc = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount, 0);
  const savings  = totalInc > 0 ? ((totalInc-totalExp)/totalInc*100).toFixed(1) : '0.0';
  const top      = catData[0];
  const best     = [...monthly].sort((a,b)=>b.net-a.net)[0];
  const worst    = [...monthly].sort((a,b)=>a.net-b.net)[0];
  const avgExp   = monthly.length ? totalExp/monthly.length : 0;
  const avgInc   = monthly.length ? totalInc/monthly.length : 0;

  const advice = Number(savings) > 25
    ? `Outstanding! A ${savings}% savings rate puts you in the top tier. Keep it up.`
    : Number(savings) > 15
    ? `Solid ${savings}% savings rate. Push past 25% for a robust financial cushion.`
    : `Your ${savings}% savings rate has room to grow. Start by trimming ${top?.name || 'top'} spending.`;

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:18 }}>

      {/* KPI row */}
      <div className="stagger" style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
        <KpiCard icon={Star}        color="#F87171" title="Top Category" value={top?.name ?? '—'} sub={top ? `${formatCurrency(top.value,true)} · ${((top.value/totalExp)*100).toFixed(0)}%` : ''} />
        <KpiCard icon={TrendingUp}  color="#34D399" title="Best Month"   value={best?.label ?? '—'} sub={best ? `Net ${formatCurrency(best.net,true)}` : ''} />
        <KpiCard icon={TrendingDown}color="#60A5FA" title="Tightest Month" value={worst?.label ?? '—'} sub={worst ? `Net ${formatCurrency(worst.net,true)}` : ''} />
        <KpiCard icon={Target}      color="#C9A84C" title="Savings Rate"  value={`${savings}%`} sub={Number(savings)>20 ? '✓ Great financial health' : 'Room to improve'} />
      </div>

      {/* Net savings bar */}
      <div className="glass-static" style={{ padding:'24px' }}>
        <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)', marginBottom:16 }}>Monthly Net Savings</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthly} margin={{ top:4, right:4, bottom:0, left:-16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize:11, fill:'var(--text-faint)', fontFamily:'Syne' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:10, fill:'var(--text-faint)', fontFamily:'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="net" name="Net Savings" radius={[6,6,0,0]} maxBarSize={48}>
              {monthly.map((m,i) => <Cell key={i} fill={m.net>=0?'#34D399':'#F87171'} fillOpacity={0.8} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18 }}>

        {/* Category bars */}
        <div className="glass-static" style={{ padding:'24px' }}>
          <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)', marginBottom:16 }}>Category Breakdown</p>
          {catData.length === 0 ? <p style={{ color:'var(--text-faint)', fontSize:13 }}>No expense data</p> : (
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {catData.map(({ name, value, color }) => {
                const pct = totalExp > 0 ? (value/totalExp*100) : 0;
                return (
                  <div key={name}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6 }}>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontSize:16 }}>{CATEGORIES[name]?.icon ?? '💳'}</span>
                        <span style={{ fontSize:12, color:'var(--text-muted)', fontWeight:600 }}>{name}</span>
                      </div>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <span className="num" style={{ fontSize:12, color:'var(--text-primary)' }}>{formatCurrency(value,true)}</span>
                        <span style={{ fontSize:11, color:'var(--text-faint)', width:28, textAlign:'right' }}>{pct.toFixed(0)}%</span>
                      </div>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${color},${color}99)` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Summary + advice */}
        <div className="glass-static" style={{ padding:'24px', display:'flex', flexDirection:'column', gap:0 }}>
          <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)', marginBottom:16 }}>Summary</p>

          {[
            { label:'Total Income',        value:formatCurrency(totalInc),         color:'var(--green)'      },
            { label:'Total Expenses',      value:formatCurrency(totalExp),         color:'var(--red)'        },
            { label:'Net Savings',         value:formatCurrency(totalInc-totalExp),color:'var(--blue)'       },
            { label:'Avg Monthly Income',  value:formatCurrency(avgInc),           color:'var(--text-muted)' },
            { label:'Avg Monthly Expenses',value:formatCurrency(avgExp),           color:'var(--text-muted)' },
            { label:'Savings Rate',        value:`${savings}%`,                    color:'var(--gold-light)' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize:12, color:'var(--text-muted)' }}>{label}</span>
              <span className="num" style={{ fontSize:13, fontWeight:500, color }}>{value}</span>
            </div>
          ))}

          {/* Advice */}
          <div style={{ marginTop:16, padding:'14px', borderRadius:12, background:'rgba(201,168,76,0.07)', border:'1px solid rgba(201,168,76,0.18)', display:'flex', gap:10 }}>
            <AlertCircle size={15} style={{ color:'var(--gold)', flexShrink:0, marginTop:1 }} />
            <p style={{ fontSize:12, color:'rgba(232,201,126,0.8)', lineHeight:1.6 }}>{advice}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
