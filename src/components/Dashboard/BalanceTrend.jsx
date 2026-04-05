import { useApp } from '../../context/AppContext';
import { computeMonthlyData } from '../../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ fontWeight:700, marginBottom:8, color:'var(--gold-light)', fontSize:12, letterSpacing:'0.05em', textTransform:'uppercase' }}>{label}</p>
      {payload.map(p => (
        <div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:20, marginTop:4 }}>
          <span style={{ color:'var(--text-muted)', fontSize:12 }}>{p.name}</span>
          <span className="num" style={{ color:p.color, fontWeight:500, fontSize:13 }}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function BalanceTrend() {
  const { transactions } = useApp();
  const data = computeMonthlyData(transactions);

  return (
    <div className="glass-static" style={{ padding:'24px', height:'100%', display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)' }}>Cash Flow</p>
        <span className="badge-gold">2024</span>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top:8, right:4, bottom:0, left:-16 }}>
          <defs>
            <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#34D399" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#34D399" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#F87171" stopOpacity={0.25}/>
              <stop offset="95%" stopColor="#F87171" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize:11, fill:'var(--text-faint)', fontFamily:'Syne' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize:10, fill:'var(--text-faint)', fontFamily:'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" iconSize={7} formatter={v=><span style={{ fontSize:11, color:'var(--text-muted)', fontFamily:'Syne' }}>{v}</span>} />
          <Area type="monotone" dataKey="income"  name="Income"   stroke="#34D399" strokeWidth={2} fill="url(#gIncome)"  dot={{ r:3, fill:'#34D399', strokeWidth:0 }} activeDot={{ r:5, fill:'#34D399' }} />
          <Area type="monotone" dataKey="expense" name="Expenses" stroke="#F87171" strokeWidth={2} fill="url(#gExpense)" dot={{ r:3, fill:'#F87171', strokeWidth:0 }} activeDot={{ r:5, fill:'#F87171' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
