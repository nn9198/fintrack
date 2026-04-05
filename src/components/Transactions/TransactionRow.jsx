import { useState } from 'react';
import { CATEGORIES } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Trash2 } from 'lucide-react';

export default function TransactionRow({ transaction:t, canDelete, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const cat = CATEGORIES[t.category] || {};

  return (
    <div className="tx-row" style={{ position:'relative' }}>
      {/* Icon */}
      <div style={{
        width:42, height:42, borderRadius:13, flexShrink:0,
        background:`${cat.color || '#999'}18`,
        border:`1px solid ${cat.color || '#999'}25`,
        display:'flex', alignItems:'center', justifyContent:'center', fontSize:19,
      }}>
        {cat.icon || '💳'}
      </div>

      {/* Info */}
      <div style={{ flex:1, minWidth:0 }}>
        <p style={{ fontSize:13, fontWeight:600, color:'var(--text-primary)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{t.description}</p>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:4 }}>
          <span style={{
            fontSize:10, fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase',
            padding:'2px 8px', borderRadius:99,
            background:`${cat.color || '#999'}18`, color:cat.color || '#999',
          }}>{t.category}</span>
          <span style={{ fontSize:11, color:'var(--text-faint)' }}>{formatDate(t.date)}</span>
        </div>
      </div>

      {/* Amount */}
      <div style={{ textAlign:'right', flexShrink:0 }}>
        <p className="num" style={{ fontSize:14, fontWeight:500, color: t.type==='income' ? 'var(--green)' : 'var(--red)' }}>
          {t.type==='income' ? '+' : '−'}{formatCurrency(t.amount)}
        </p>
        <p style={{ fontSize:10, color:'var(--text-faint)', marginTop:3, textTransform:'uppercase', letterSpacing:'0.05em' }}>{t.type}</p>
      </div>

      {/* Delete */}
      {canDelete && (
        <div style={{ flexShrink:0, marginLeft:8 }}>
          {confirm ? (
            <div style={{ display:'flex', gap:6 }}>
              <button onClick={() => onDelete(t.id)} style={{
                fontSize:11, padding:'5px 10px', borderRadius:7, border:'none', cursor:'pointer',
                background:'rgba(248,113,113,0.18)', color:'var(--red)', fontWeight:700,
              }}>Del</button>
              <button onClick={() => setConfirm(false)} style={{
                fontSize:11, padding:'5px 10px', borderRadius:7,
                border:'1px solid var(--border-soft)', background:'transparent', color:'var(--text-muted)', cursor:'pointer',
              }}>No</button>
            </div>
          ) : (
            <button onClick={() => setConfirm(true)} style={{
              padding:7, borderRadius:8, border:'1px solid transparent', background:'transparent',
              color:'var(--text-faint)', cursor:'pointer', display:'flex',
              transition:'all 0.15s', opacity:0,
            }}
              className="delete-btn"
              onMouseEnter={e=>{e.currentTarget.style.color='var(--red)';e.currentTarget.style.background='rgba(248,113,113,0.1)';e.currentTarget.style.borderColor='rgba(248,113,113,0.2)'}}
              onMouseLeave={e=>{e.currentTarget.style.color='var(--text-faint)';e.currentTarget.style.background='transparent';e.currentTarget.style.borderColor='transparent'}}>
              <Trash2 size={14} />
            </button>
          )}
        </div>
      )}

      <style>{`.tx-row:hover .delete-btn { opacity:1 !important; }`}</style>
    </div>
  );
}
