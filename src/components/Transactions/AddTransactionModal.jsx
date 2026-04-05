import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/mockData';
import { X } from 'lucide-react';

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp();
  const [form, setForm] = useState({ date:new Date().toISOString().slice(0,10), description:'', amount:'', type:'expense', category:'Food' });
  const [error, setError] = useState('');

  const cats = form.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = t => {
    setForm(f => ({ ...f, type:t, category: t==='expense' ? 'Food' : 'Salary' }));
    setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.description.trim()) { setError('Description is required.'); return; }
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) { setError('Enter a valid positive amount.'); return; }
    addTransaction(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
          <p className="font-display" style={{ fontSize:22, color:'var(--text-primary)' }}>New Transaction</p>
          <button onClick={onClose} style={{ padding:6, borderRadius:8, border:'1px solid var(--border-soft)', background:'transparent', color:'var(--text-muted)', cursor:'pointer', display:'flex' }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text-primary)'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border-soft)';e.currentTarget.style.color='var(--text-muted)'}}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
          {/* Type */}
          <div style={{ display:'flex', gap:8, padding:4, background:'rgba(255,255,255,0.04)', borderRadius:12, border:'1px solid var(--border-soft)' }}>
            {['expense','income'].map(t => (
              <button type="button" key={t} onClick={() => handleTypeChange(t)}
                style={{
                  flex:1, padding:'9px', borderRadius:9, fontSize:12, fontWeight:700, letterSpacing:'0.05em', textTransform:'uppercase',
                  cursor:'pointer', transition:'all 0.18s', border:'none',
                  background: form.type===t ? (t==='income' ? 'rgba(52,211,153,0.2)' : 'rgba(248,113,113,0.18)') : 'transparent',
                  color: form.type===t ? (t==='income' ? 'var(--green)' : 'var(--red)') : 'var(--text-muted)',
                  boxShadow: form.type===t ? `inset 0 0 0 1px ${t==='income' ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.28)'}` : 'none',
                }}>
                {t}
              </button>
            ))}
          </div>

          {/* Description */}
          <div>
            <label style={{ display:'block', fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:6 }}>Description</label>
            <input placeholder="e.g. Grocery Shopping" value={form.description}
              onChange={e => setForm(f => ({ ...f, description:e.target.value }))} />
          </div>

          {/* Amount + Date */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div>
              <label style={{ display:'block', fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:6 }}>Amount (USD)</label>
              <input type="number" min="0.01" step="0.01" placeholder="0.00"
                value={form.amount} onChange={e => setForm(f => ({ ...f, amount:e.target.value }))} />
            </div>
            <div>
              <label style={{ display:'block', fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:6 }}>Date</label>
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date:e.target.value }))} />
            </div>
          </div>

          {/* Category */}
          <div>
            <label style={{ display:'block', fontSize:10, color:'var(--text-muted)', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:6 }}>Category</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category:e.target.value }))}>
              {cats.map(c => <option key={c} value={c}>{CATEGORIES[c]?.icon} {c}</option>)}
            </select>
          </div>

          {error && (
            <p style={{ fontSize:12, color:'var(--red)', background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:8, padding:'8px 12px' }}>{error}</p>
          )}

          <div style={{ display:'flex', gap:10, marginTop:4 }}>
            <button type="button" onClick={onClose} className="btn-ghost" style={{ flex:1 }}>Cancel</button>
            <button type="submit" className="btn-gold" style={{ flex:1 }}>Add Transaction</button>
          </div>
        </form>
      </div>
    </div>
  );
}
