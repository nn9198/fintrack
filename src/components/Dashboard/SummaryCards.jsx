import { useApp } from '../../context/AppContext';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const CARDS = [
  { key:'balance',       label:'Total Balance',  icon:Wallet,      accent:'rgba(96,165,250,0.14)',  border:'rgba(96,165,250,0.22)',  iconColor:'#60A5FA',     valColor: v => v < 0 ? 'var(--red)' : '#93C5FD' },
  { key:'totalIncome',   label:'Total Income',   icon:TrendingUp,  accent:'rgba(52,211,153,0.12)',  border:'rgba(52,211,153,0.20)',  iconColor:'var(--green)',valColor:() => 'var(--green)' },
  { key:'totalExpenses', label:'Total Expenses', icon:TrendingDown,accent:'rgba(248,113,113,0.10)', border:'rgba(248,113,113,0.18)',iconColor:'var(--red)',  valColor:() => 'var(--red)' },
  { key:'savingsRate',   label:'Savings Rate',   icon:PiggyBank,   accent:'rgba(201,168,76,0.10)',  border:'rgba(201,168,76,0.22)', iconColor:'var(--gold)', valColor:() => 'var(--gold-light)', suffix:'%' },
];

export default function SummaryCards() {
  const { stats } = useApp();
  return (
    <div className="stagger" style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:14 }}>
      {CARDS.map(({ key, label, icon:Icon, accent, border, iconColor, valColor, suffix }) => {
        const val = stats[key];
        return (
          <div key={key} className="glass" style={{ padding:'22px', borderColor:border, position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:-28, right:-28, width:96, height:96, borderRadius:'50%', background:accent, filter:'blur(30px)', pointerEvents:'none' }} />
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14, position:'relative' }}>
              <p style={{ fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase' }}>{label}</p>
              <div style={{ width:30, height:30, borderRadius:8, background:`${iconColor}18`, border:`1px solid ${iconColor}28`, display:'flex', alignItems:'center', justifyContent:'center', color:iconColor }}>
                <Icon size={13} />
              </div>
            </div>
            <p className="num" style={{ fontSize:22, fontWeight:500, color:valColor(val), lineHeight:1, position:'relative' }}>
              {suffix ? `${val}${suffix}` : formatCurrency(val, true)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
