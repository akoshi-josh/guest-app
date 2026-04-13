import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');

  .rao-overlay {
    position: fixed; inset: 0; z-index: 1100;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,.55);
    padding: 16px;
    font-family: 'Roboto', sans-serif;
  }

  .rao-box {
    background: #f2f5f3;
    border-radius: 20px;
    width: 100%; max-width: 560px;
    max-height: 90vh;
    display: flex; flex-direction: column;
    overflow: hidden;
  }

  .rao-head {
    background: #07713c;
    padding: 18px 22px;
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    overflow: hidden;
  }

  .rao-head-deco1 {
    position: absolute;
    top: -24px; right: -24px;
    width: 100px; height: 100px;
    border-radius: 50%;
    border: 18px solid rgba(219,186,20,0.18);
    pointer-events: none;
  }

  .rao-head-deco2 {
    position: absolute;
    bottom: -28px; right: 70px;
    width: 70px; height: 70px;
    border-radius: 50%;
    background: rgba(219,186,20,0.07);
    pointer-events: none;
  }

  .rao-head-left { position: relative; z-index: 1; }

  .rao-eyebrow {
    font-size: .67rem;
    font-weight: 700;
    letter-spacing: .13em;
    text-transform: uppercase;
    color: #dbba14;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .rao-eyebrow-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #dbba14;
  }

  .rao-title {
    color: #fff;
    font-size: 1rem;
    font-weight: 700;
    margin: 0;
    font-family: 'Roboto', sans-serif;
  }

  .rao-sub {
    color: rgba(255,255,255,.6);
    font-size: .78rem;
    margin: 3px 0 0;
    font-family: 'Roboto', sans-serif;
    font-weight: 300;
  }

  .rao-x {
    background: rgba(255,255,255,.15);
    border: none;
    width: 32px; height: 32px;
    border-radius: 50%;
    cursor: pointer;
    color: #fff;
    font-size: 1.1rem;
    display: flex; align-items: center; justify-content: center;
    position: relative; z-index: 1;
    transition: background .15s;
    flex-shrink: 0;
  }

  .rao-x:hover { background: rgba(255,255,255,.28); }

  .rao-banner {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 10px 16px;
    background: #fffdf0;
    border-bottom: 1px solid #f0de7a;
    font-size: .78rem;
    color: #7a6500;
    line-height: 1.5;
    flex-shrink: 0;
    font-family: 'Roboto', sans-serif;
  }

  .rao-banner-icon {
    width: 22px; height: 22px;
    border-radius: 50%;
    background: #dbba14;
    display: flex; align-items: center; justify-content: center;
    font-size: .72rem;
    flex-shrink: 0;
    margin-top: 1px;
  }

  .rao-search {
    padding: 10px 16px;
    flex-shrink: 0;
    border-bottom: 1px solid #e3ece7;
    background: #fff;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .rao-search-icon {
    width: 16px; height: 16px;
    stroke: #8aaa96; stroke-width: 2;
    fill: none;
    flex-shrink: 0;
  }

  .rao-search-input {
    flex: 1;
    border: none;
    outline: none;
    font-size: .88rem;
    font-family: 'Roboto', sans-serif;
    color: #1a2e24;
    background: transparent;
  }

  .rao-search-input::placeholder { color: #b5c9bf; }

  .rao-cats {
    display: flex;
    gap: 6px;
    padding: 10px 16px;
    flex-shrink: 0;
    border-bottom: 1px solid #e3ece7;
    background: #fff;
    overflow-x: auto;
  }

  .rao-cats::-webkit-scrollbar { height: 0; }

  .rao-cat {
    padding: 5px 13px;
    border-radius: 100px;
    border: 1.5px solid #d4e0da;
    font-size: .73rem;
    font-weight: 500;
    cursor: pointer;
    font-family: 'Roboto', sans-serif;
    white-space: nowrap;
    background: #fafcfb;
    color: #4a6657;
    transition: all .15s;
  }

  .rao-cat.active {
    background: #07713c;
    border-color: #07713c;
    color: #fff;
  }

  .rao-cat:hover:not(.active) {
    border-color: #07713c;
    color: #07713c;
  }

  .rao-list {
    flex: 1;
    overflow-y: auto;
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .rao-list::-webkit-scrollbar { width: 4px; }
  .rao-list::-webkit-scrollbar-thumb { background: #c0d8cb; border-radius: 10px; }

  .rao-item {
    background: #fff;
    border-radius: 12px;
    border: 1.5px solid #e3ece7;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    transition: border-color .15s, box-shadow .15s;
  }

  .rao-item.selected {
    border-color: #07713c;
    box-shadow: 0 0 0 2px rgba(7,113,60,0.1);
  }

  .rao-item-img {
    width: 52px; height: 52px;
    border-radius: 10px;
    flex-shrink: 0;
    background: #f2f8f5;
    overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem;
    border: 1px solid #e3ece7;
  }

  .rao-item-img img { width: 100%; height: 100%; object-fit: cover; }

  .rao-item-info { flex: 1; min-width: 0; }

  .rao-item-name {
    font-size: .88rem;
    font-weight: 700;
    color: #1a2e24;
    font-family: 'Roboto', sans-serif;
  }

  .rao-item-cat {
    font-size: .7rem;
    color: #8aaa96;
    text-transform: capitalize;
    margin-top: 2px;
    font-family: 'Roboto', sans-serif;
  }

  .rao-item-price {
    font-size: .9rem;
    font-weight: 700;
    color: #07713c;
    font-family: 'Roboto', sans-serif;
    margin-top: 2px;
  }

  .rao-qty {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .rao-qty-btn {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 1.5px solid #d4e0da;
    background: #fff;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all .15s;
    font-size: .9rem;
    font-weight: 700;
    font-family: 'Roboto', sans-serif;
  }

  .rao-qty-btn.add {
    background: #07713c;
    border-color: #07713c;
    color: #fff;
  }

  .rao-qty-btn.add:hover { background: #055e32; }

  .rao-qty-btn.sub { color: #07713c; }
  .rao-qty-btn.sub:hover { background: #f2f8f5; border-color: #07713c; }

  .rao-qty-num {
    font-size: .9rem;
    font-weight: 700;
    color: #1a2e24;
    min-width: 20px;
    text-align: center;
    font-family: 'Roboto', sans-serif;
  }

  .rao-empty {
    text-align: center;
    color: #8aaa96;
    font-size: .86rem;
    padding: 40px 0;
    font-family: 'Roboto', sans-serif;
  }

  .rao-cart {
    flex-shrink: 0;
    border-top: 1px solid #e3ece7;
    background: #fff;
    padding: 14px 16px;
  }

  .rao-cart-summary {
    background: #f2f8f5;
    border: 1.5px solid #a8d4bc;
    border-radius: 10px;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    position: relative;
    overflow: hidden;
  }

  .rao-cart-summary::after {
    content: '';
    position: absolute;
    right: -14px; top: -14px;
    width: 50px; height: 50px;
    border-radius: 50%;
    background: rgba(219,186,20,0.1);
    pointer-events: none;
  }

  .rao-cart-items {
    font-size: .82rem;
    color: #07713c;
    font-weight: 600;
    font-family: 'Roboto', sans-serif;
  }

  .rao-cart-total {
    font-size: 1rem;
    font-weight: 700;
    color: #07713c;
    font-family: 'Roboto', sans-serif;
  }

  .rao-foot {
    display: flex;
    gap: 10px;
  }

  .rao-cancel {
    flex: 1;
    padding: 11px;
    background: #fafcfb;
    border: 1.5px solid #d4e0da;
    border-radius: 10px;
    cursor: pointer;
    font-size: .88rem;
    font-weight: 500;
    color: #4a6657;
    font-family: 'Roboto', sans-serif;
    transition: border-color .15s;
  }

  .rao-cancel:hover { border-color: #07713c; color: #07713c; }

  .rao-confirm {
    flex: 2;
    padding: 11px;
    background: #07713c;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-size: .88rem;
    font-weight: 700;
    color: #fff;
    font-family: 'Roboto', sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background .15s;
    position: relative;
    overflow: hidden;
  }

  .rao-confirm::before {
    content: '';
    position: absolute;
    right: -16px; top: -16px;
    width: 50px; height: 50px;
    border-radius: 50%;
    background: rgba(219,186,20,0.18);
    pointer-events: none;
  }

  .rao-confirm:hover:not(:disabled) { background: #055e32; }
  .rao-confirm:disabled { background: #aaa; cursor: not-allowed; }

  .rao-confirm-dot {
    width: 20px; height: 20px;
    border-radius: 50%;
    background: #dbba14;
    display: flex; align-items: center; justify-content: center;
    font-size: .68rem;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
  }

  .rao-confirm-text { position: relative; z-index: 1; }

  @media (max-width: 480px) {
    .rao-box { max-height: 95vh; border-radius: 16px; }
    .rao-overlay { padding: 8px; }
  }
`

const CATEGORIES = ['all', 'food', 'beverage', 'dessert', 'snack', 'special']
const CAT_EMOJI  = { food: '🍛', beverage: '🥤', dessert: '🍰', snack: '🍿', special: '⭐', all: '🍽' }

export default function RestaurantAddOnsModal({ onClose, onConfirm, guestName = 'Guest', roomNumber = '' }) {
  const [items,   setItems]   = useState([])
  const [loading, setLoading] = useState(true)
  const [cart,    setCart]    = useState({})
  const [search,  setSearch]  = useState('')
  const [cat,     setCat]     = useState('all')

  useEffect(() => {
    supabase.from('restaurant_items').select('*').eq('status', 'available').order('category')
      .then(({ data }) => { setItems(data || []); setLoading(false) })
  }, [])

  const setQty = (id, delta) => setCart(prev => {
    const next = Math.max(0, (prev[id] || 0) + delta)
    if (next === 0) { const { [id]: _, ...rest } = prev; return rest }
    return { ...prev, [id]: next }
  })

  const filtered  = items.filter(it =>
    it.name.toLowerCase().includes(search.toLowerCase()) &&
    (cat === 'all' || it.category === cat)
  )
  const cartItems = items.filter(it => cart[it.id])
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0)
  const cartTotal = cartItems.reduce((s, it) => s + it.price * (cart[it.id] || 0), 0)

  const handleConfirm = () => {
    if (cartCount === 0) return
    const charges = cartItems.map(it => ({
      id:                 `rst-${it.id}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name:               `[Restaurant] ${it.name} ×${cart[it.id]}`,
      amount:             it.price * cart[it.id],
      from_restaurant:    true,
      restaurant_item_id: it.id,
      qty:                cart[it.id],
      unit_price:         it.price,
    }))
    onConfirm(charges, cartTotal)
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="rao-overlay" onClick={onClose}>
        <div className="rao-box" onClick={e => e.stopPropagation()}>

          <div className="rao-head">
            <div className="rao-head-deco1" />
            <div className="rao-head-deco2" />
            <div className="rao-head-left">
              <div className="rao-eyebrow">
                <div className="rao-eyebrow-dot" />
                RESTAURANT
              </div>
              <p className="rao-title">Pre-Order Menu</p>
              <p className="rao-sub">Items will be ready when you check in</p>
            </div>
            <button className="rao-x" onClick={onClose}>×</button>
          </div>

          <div className="rao-banner">
            <div className="rao-banner-icon">⏰</div>
            <span><strong>Pre-order:</strong> The restaurant will be notified automatically when you check in.</span>
          </div>

          <div className="rao-search">
            <svg className="rao-search-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="22" y2="22"/></svg>
            <input
              className="rao-search-input"
              placeholder="Search menu items..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="rao-cats">
            {CATEGORIES.map(c => (
              <button
                key={c}
                className={`rao-cat${cat === c ? ' active' : ''}`}
                onClick={() => setCat(c)}
              >
                {CAT_EMOJI[c]} {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          <div className="rao-list">
            {loading ? (
              <div className="rao-empty">Loading menu…</div>
            ) : filtered.length === 0 ? (
              <div className="rao-empty">No items found.</div>
            ) : filtered.map(it => {
              const qty = cart[it.id] || 0
              return (
                <div key={it.id} className={`rao-item${qty > 0 ? ' selected' : ''}`}>
                  <div className="rao-item-img">
                    {it.image_url
                      ? <img src={it.image_url} alt={it.name} />
                      : <span>{CAT_EMOJI[it.category] || '🍽'}</span>
                    }
                  </div>
                  <div className="rao-item-info">
                    <div className="rao-item-name">{it.name}</div>
                    <div className="rao-item-cat">{it.category}</div>
                    <div className="rao-item-price">₱{parseFloat(it.price).toLocaleString()}</div>
                  </div>
                  <div className="rao-qty">
                    {qty > 0 && (
                      <button className="rao-qty-btn sub" onClick={() => setQty(it.id, -1)}>−</button>
                    )}
                    {qty > 0 && <span className="rao-qty-num">{qty}</span>}
                    <button className="rao-qty-btn add" onClick={() => setQty(it.id, 1)}>+</button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="rao-cart">
            {cartCount > 0 && (
              <div className="rao-cart-summary">
                <span className="rao-cart-items">🛒 {cartCount} item{cartCount !== 1 ? 's' : ''} selected</span>
                <span className="rao-cart-total">₱{cartTotal.toLocaleString()}</span>
              </div>
            )}
            <div className="rao-foot">
              <button className="rao-cancel" onClick={onClose}>Cancel</button>
              <button className="rao-confirm" onClick={handleConfirm} disabled={cartCount === 0}>
                <span className="rao-confirm-dot">✓</span>
                <span className="rao-confirm-text">
                  {cartCount === 0 ? 'Select items' : `Pre-Order — ₱${cartTotal.toLocaleString()}`}
                </span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}