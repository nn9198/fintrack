import { useApp } from '../../context/AppContext';
import { computeCategoryData } from '../../data/mockData';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="custom-tooltip">
      <p style={{ fontWeight:700, color:'var(--gold-light)', fontSize:12, letterSpacing:'0.05em', textTransform:'uppercase', marginBottom:4 }}>{name}</p>
      <p className="num" style={{ color:'var(--text-primary)', fontSize:14 }}>{formatCurrency(value)}</p>
    </div>
  );
}

export default function SpendingBreakdown() {
  const { transactions } = useApp();
  const data  = computeCategoryData(transactions);
  const total = data.reduce((s,d) => s + d.value, 0);

  return (
    <div className="glass-static" style={{ padding:'24px', height:'100%', display:'flex', flexDirection:'column', gap:16 }}>
      <p className="font-display" style={{ fontSize:18, color:'var(--text-primary)' }}>Spending</p>

      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={74} paddingAngle={3} dataKey="value" strokeWidth={0}>
            {data.map((e,i) => <Cell key={i} fill={e.color} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {data.slice(0,6).map(({ name, value, color }) => (
          <div key={name} style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:color, flexShrink:0, boxShadow:`0 0 6px ${color}88` }} />
            <span style={{ flex:1, fontSize:12, color:'var(--text-muted)', minWidth:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{name}</span>
            <span className="num" style={{ fontSize:12, color:'var(--text-primary)', fontWeight:500 }}>{formatCurrency(value,true)}</span>
            <span style={{ fontSize:11, color:'var(--text-faint)', width:30, textAlign:'right' }}>{((value/total)*100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
