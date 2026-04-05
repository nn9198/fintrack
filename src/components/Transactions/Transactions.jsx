import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import TransactionRow from './TransactionRow';
import AddTransactionModal from './AddTransactionModal';
import { Search, SlidersHorizontal, Plus, X } from 'lucide-react';

const ALL_CATS = Object.keys(CATEGORIES);
const SORT_OPTIONS = [
  { value:'date-desc',   label:'Newest First'  },
  { value:'date-asc',    label:'Oldest First'  },
  { value:'amount-desc', label:'High → Low'    },
  { value:'amount-asc',  label:'Low → High'    },
];

export default function Transactions() {
  const { filteredTransactions, filters, setFilters, role, deleteTransaction } = useApp();
  const [showModal,   setShowModal]   = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:16 }}>

      {/* Controls */}
      <div className="glass-static" style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          {/* Search */}
          <div style={{ flex:1, position:'relative' }}>
            <Search size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-faint)', pointerEvents:'none' }} />
            <input
              placeholder="Search transactions…"
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search:e.target.value }))}
              style={{ paddingLeft:34, paddingRight: filters.search ? 32 : 14 }}
            />
            {filters.search && (
              <button onClick={() => setFilters(f => ({ ...f, search:'' }))} style={{
                position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
                background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', display:'flex',
              }}><X size={13} /></button>
            )}
          </div>

          {/* Filter toggle */}
          <button onClick={() => setShowFilters(s=>!s)} style={{
            padding:'10px 12px', borderRadius:10, border:`1px solid ${showFilters ? 'rgba(201,168,76,0.4)' : 'var(--border-soft)'}`,
            background: showFilters ? 'rgba(201,168,76,0.1)' : 'transparent',
            color: showFilters ? 'var(--gold-light)' : 'var(--text-muted)', cursor:'pointer', display:'flex',
            transition:'all 0.18s',
          }}>
            <SlidersHorizontal size={15} />
          </button>

          {/* Add */}
          {role === 'admin' && (
            <button onClick={() => setShowModal(true)} className="btn-gold" style={{ padding:'10px 16px', gap:6, whiteSpace:'nowrap' }}>
              <Plus size={14} /> <span>Add</span>
            </button>
          )}
        </div>

        {showFilters && (
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, paddingTop:10, borderTop:'1px solid var(--border-soft)' }}>
            {[
              { val:filters.type, onChange:v=>setFilters(f=>({...f,type:v})), options:[['all','All Types'],['income','Income'],['expense','Expenses']] },
              { val:filters.category, onChange:v=>setFilters(f=>({...f,category:v})), options:[['all','All Categories'],...ALL_CATS.map(c=>[c,`${CATEGORIES[c].icon} ${c}`])] },
              { val:filters.sortBy, onChange:v=>setFilters(f=>({...f,sortBy:v})), options:SORT_OPTIONS.map(o=>[o.value,o.label]) },
            ].map((sel, i) => (
              <select key={i} value={sel.val} onChange={e=>sel.onChange(e.target.value)} style={{ width:'auto', padding:'7px 12px', fontSize:12 }}>
                {sel.options.map(([v,l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            ))}
            <button onClick={() => setFilters({ search:'', type:'all', category:'all', sortBy:'date-desc' })}
              style={{ fontSize:11, color:'var(--text-faint)', background:'none', border:'none', cursor:'pointer', fontWeight:600, letterSpacing:'0.04em', textTransform:'uppercase', padding:'0 4px' }}>
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Count + role notice */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 4px' }}>
        <p style={{ fontSize:11, color:'var(--text-faint)', fontWeight:600, letterSpacing:'0.05em', textTransform:'uppercase' }}>
          {filteredTransactions.length} transaction{filteredTransactions.length!==1?'s':''}
        </p>
        {role==='viewer' && (
          <span className="badge-gold" style={{ background:'rgba(201,168,76,0.08)', borderColor:'rgba(201,168,76,0.18)' }}>
            👁 Viewer — read only
          </span>
        )}
      </div>

      {/* List */}
      <div className="glass-static" style={{ padding:'8px 12px' }}>
        {filteredTransactions.length === 0 ? (
          <div style={{ padding:'60px 0', textAlign:'center' }}>
            <p style={{ fontSize:40, marginBottom:12 }}>🔍</p>
            <p style={{ fontWeight:600, color:'var(--text-muted)', fontSize:14 }}>No transactions found</p>
            <p style={{ fontSize:12, color:'var(--text-faint)', marginTop:4 }}>Try adjusting your filters</p>
          </div>
        ) : filteredTransactions.map(t => (
          <TransactionRow key={t.id} transaction={t} canDelete={role==='admin'} onDelete={deleteTransaction} />
        ))}
      </div>

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
