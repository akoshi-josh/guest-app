import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');

  .modal-backdrop {
    position: fixed; inset: 0; z-index: 1000;
    background: rgba(0,0,0,.55);
    display: flex; align-items: center; justify-content: center;
    padding: 16px;
    font-family: 'Roboto', sans-serif;
  }

  .modal-box {
    background: #f2f5f3;
    border-radius: 20px;
    width: 100%; max-width: 640px;
    max-height: 90vh;
    display: flex; flex-direction: column;
    overflow: hidden;
  }

  .modal-header {
    background: #07713c;
    padding: 20px 22px 18px;
    flex-shrink: 0;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    overflow: hidden;
  }

  .modal-header-deco1 {
    position: absolute;
    top: -28px; right: -28px;
    width: 110px; height: 110px;
    border-radius: 50%;
    border: 20px solid rgba(219,186,20,0.18);
    pointer-events: none;
  }

  .modal-header-deco2 {
    position: absolute;
    bottom: -30px; right: 60px;
    width: 80px; height: 80px;
    border-radius: 50%;
    background: rgba(219,186,20,0.07);
    pointer-events: none;
  }

  .modal-eyebrow {
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: #dbba14;
    margin-bottom: 5px;
    display: flex;
    align-items: center;
    gap: 7px;
    position: relative;
    z-index: 1;
  }

  .modal-eyebrow-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: #dbba14;
    flex-shrink: 0;
  }

  .modal-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    margin: 0;
    letter-spacing: -.01em;
    position: relative;
    z-index: 1;
  }

  .modal-close {
    background: rgba(255,255,255,.15);
    border: none;
    width: 34px; height: 34px;
    border-radius: 50%;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    position: relative; z-index: 1;
    flex-shrink: 0;
    margin-top: 2px;
    transition: background .15s;
  }

  .modal-close:hover { background: rgba(255,255,255,.28); }

  .modal-close svg {
    width: 16px; height: 16px;
    stroke: #fff; stroke-width: 2.5;
    fill: none; stroke-linecap: round;
  }

  .modal-filters {
    background: #fff;
    padding: 12px 16px;
    border-bottom: 1px solid #e3ece7;
    flex-shrink: 0;
  }

  .filter-row {
    display: flex; gap: 6px; flex-wrap: wrap;
    margin-bottom: 10px;
  }

  .filter-btn {
    padding: 5px 14px;
    border-radius: 100px;
    border: 1.5px solid #d4e0da;
    font-size: .75rem;
    font-weight: 500;
    cursor: pointer;
    background: #fafcfb;
    color: #4a6657;
    font-family: 'Roboto', sans-serif;
    transition: all .15s;
  }

  .filter-btn.active { background: #07713c; border-color: #07713c; color: #fff; }
  .filter-btn:hover:not(.active) { border-color: #07713c; color: #07713c; }

  .modal-search {
    width: 100%;
    padding: 9px 13px;
    border: 1.5px solid #d4e0da;
    border-radius: 10px;
    font-size: .88rem;
    font-family: 'Roboto', sans-serif;
    color: #1a2e24;
    background: #fafcfb;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }

  .modal-search:focus { border-color: #07713c; box-shadow: 0 0 0 3px rgba(7,113,60,0.1); background: #fff; }
  .modal-search::placeholder { color: #b5c9bf; }

  .modal-stats {
    display: flex;
    gap: 8px;
    padding: 10px 16px;
    border-bottom: 1px solid #e3ece7;
    background: #fafcfb;
    flex-shrink: 0;
  }

  .stat-pill {
    padding: 4px 12px;
    border-radius: 100px;
    font-size: .72rem;
    font-weight: 700;
    font-family: 'Roboto', sans-serif;
  }

  .stat-pill.avail { background: #e6f5ee; color: #07713c; }
  .stat-pill.occ   { background: #fdecea; color: #b71c1c; }
  .stat-pill.total { background: #f0f0ec; color: #555; }

  .modal-body {
    flex: 1;
    overflow-y: auto;
    padding: 14px 16px;
  }

  .modal-body::-webkit-scrollbar { width: 4px; }
  .modal-body::-webkit-scrollbar-thumb { background: #c0d8cb; border-radius: 10px; }

  .modal-loading {
    text-align: center;
    padding: 40px 0;
    color: #8aaa96;
    font-size: .88rem;
    font-family: 'Roboto', sans-serif;
  }

  .ld { display: flex; justify-content: center; gap: 6px; margin-bottom: 12px; }
  .ld div { width: 8px; height: 8px; border-radius: 50%; background: #07713c; animation: bounce .8s infinite alternate; }
  .ld div:nth-child(2) { animation-delay: .15s; }
  .ld div:nth-child(3) { animation-delay: .3s; }
  @keyframes bounce { from { opacity: .3; transform: translateY(0); } to { opacity: 1; transform: translateY(-6px); } }

  .modal-empty {
    text-align: center;
    padding: 40px 0;
    color: #8aaa96;
    font-size: .88rem;
    font-family: 'Roboto', sans-serif;
  }

  .room-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 12px;
  }

  .room-card {
    background: #fff;
    border-radius: 14px;
    border: 1.5px solid #e3ece7;
    cursor: pointer;
    position: relative;
    transition: border-color .2s, box-shadow .2s;
    overflow: hidden;
  }

  .room-card:hover:not(.occupied) { border-color: #07713c; box-shadow: 0 0 0 3px rgba(7,113,60,0.1); }
  .room-card.selected { border-color: #07713c; box-shadow: 0 0 0 3px rgba(7,113,60,0.15); }
  .room-card.occupied { opacity: .55; cursor: not-allowed; }

  .room-card-img {
    width: 100%;
    height: 140px;
    object-fit: cover;
    display: block;
    background: #e8f0eb;
  }

  .room-card-img-placeholder {
    width: 100%;
    height: 140px;
    background: linear-gradient(135deg, #e8f0eb, #d4e8dc);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 6px;
    color: #8aaa96;
    font-size: .78rem;
    font-family: 'Roboto', sans-serif;
  }

  .room-card-img-placeholder svg {
    width: 32px; height: 32px;
    stroke: #a8d4bc; stroke-width: 1.5;
    fill: none;
  }

  .room-card-img-btn {
    position: absolute;
    top: 8px; right: 8px;
    background: rgba(0,0,0,.45);
    border: none;
    border-radius: 7px;
    padding: 4px 9px;
    font-size: .68rem;
    font-weight: 700;
    color: #fff;
    cursor: pointer;
    font-family: 'Roboto', sans-serif;
    display: flex;
    align-items: center;
    gap: 4px;
    transition: background .15s;
    z-index: 2;
  }

  .room-card-img-btn:hover { background: rgba(0,0,0,.65); }

  .room-card-body { padding: 12px 14px 14px; }

  .room-status-badge {
    display: inline-block;
    font-size: .62rem;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 100px;
    text-transform: uppercase;
    letter-spacing: .07em;
    font-family: 'Roboto', sans-serif;
    margin-bottom: 8px;
  }

  .room-status-badge.avail { background: #e6f5ee; color: #07713c; }
  .room-status-badge.occ   { background: #fdecea; color: #b71c1c; }

  .selected-check {
    position: absolute;
    top: 8px; left: 8px;
    width: 22px; height: 22px;
    border-radius: 50%;
    background: #07713c;
    display: flex; align-items: center; justify-content: center;
    z-index: 2;
  }

  .selected-check svg {
    width: 12px; height: 12px;
    stroke: #fff; stroke-width: 2.5;
    fill: none; stroke-linecap: round; stroke-linejoin: round;
  }

  .room-card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 8px;
  }

  .room-num { font-size: 1rem; font-weight: 700; color: #07713c; font-family: 'Roboto', sans-serif; }
  .room-type-label { font-size: .72rem; color: #8aaa96; margin-top: 2px; font-family: 'Roboto', sans-serif; }
  .room-price-wrap { text-align: right; }
  .room-price { font-size: .95rem; font-weight: 700; color: #07713c; font-family: 'Roboto', sans-serif; }
  .room-price-sub { font-size: .68rem; color: #aaa; font-family: 'Roboto', sans-serif; }

  .room-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }

  .tag {
    padding: 3px 9px;
    border-radius: 100px;
    background: #f2f5f3;
    border: 1px solid #e3ece7;
    font-size: .68rem;
    font-weight: 500;
    color: #4a6657;
    font-family: 'Roboto', sans-serif;
  }

  .tag.tag-type.standard { background: #e6f5ee; color: #07713c; border-color: #a8d4bc; }
  .tag.tag-type.deluxe   { background: #fffdf0; color: #7a6500; border-color: #dbba14; }
  .tag.tag-type.suite    { background: #f0eeff; color: #5b3faa; border-color: #b8a0e8; }

  .room-desc { font-size: .74rem; color: #8aaa96; line-height: 1.5; font-family: 'Roboto', sans-serif; }

  .modal-footer {
    background: #fff;
    padding: 12px 16px;
    border-top: 1px solid #e3ece7;
    flex-shrink: 0;
  }

  .btn-cancel {
    padding: 10px 24px;
    border: 1.5px solid #d4e0da;
    border-radius: 10px;
    background: #fafcfb;
    color: #4a6657;
    font-size: .88rem;
    font-weight: 500;
    cursor: pointer;
    font-family: 'Roboto', sans-serif;
    transition: border-color .15s;
  }

  .btn-cancel:hover { border-color: #07713c; color: #07713c; }

  .img-viewer {
    position: fixed;
    inset: 0;
    z-index: 2000;
    background: rgba(0,0,0,.92);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .img-viewer img {
    max-width: 100vw;
    max-height: 100vh;
    object-fit: contain;
    display: block;
  }

  .img-viewer-close {
    position: fixed;
    top: 16px; right: 16px;
    background: rgba(255,255,255,.15);
    border: 1.5px solid rgba(255,255,255,.3);
    width: 42px; height: 42px;
    border-radius: 50%;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background .15s;
    z-index: 2001;
  }

  .img-viewer-close:hover { background: rgba(255,255,255,.28); }

  .img-viewer-close svg {
    width: 18px; height: 18px;
    stroke: #fff; stroke-width: 2.5;
    fill: none; stroke-linecap: round;
  }

  .img-viewer-caption {
    position: fixed;
    bottom: 24px; left: 50%;
    transform: translateX(-50%);
    background: rgba(0,0,0,.6);
    color: #fff;
    padding: 8px 20px;
    border-radius: 100px;
    font-size: .82rem;
    font-weight: 500;
    font-family: 'Roboto', sans-serif;
    white-space: nowrap;
    z-index: 2001;
  }

  @media (max-width: 480px) {
    .room-grid { grid-template-columns: 1fr; }
    .modal-box { max-height: 95vh; border-radius: 16px; }
  }
`

const TYPE_ORDER = ['Standard', 'Deluxe', 'Suite']

export default function RoomSelectModal({ onSelect, onClose, selectedId }) {
  const [rooms,     setRooms]     = useState([])
  const [loading,   setLoading]   = useState(true)
  const [filter,    setFilter]    = useState('All')
  const [search,    setSearch]    = useState('')
  const [viewerImg, setViewerImg] = useState(null)
  const [viewerLabel, setViewerLabel] = useState('')

  useEffect(() => {
    fetchRooms()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  async function fetchRooms() {
    setLoading(true)
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .order('room_number', { ascending: true })
    if (!error) setRooms(data || [])
    setLoading(false)
  }

  const types    = ['All', ...TYPE_ORDER.filter(t => rooms.some(r => r.type === t))]
  const filtered = rooms.filter(r => {
    const matchType   = filter === 'All' || r.type === filter
    const matchSearch = !search ||
      r.room_number.toLowerCase().includes(search.toLowerCase()) ||
      r.description?.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

  const available   = filtered.filter(r => r.status === 'available')
  const unavailable = filtered.filter(r => r.status !== 'available')
  const sorted      = [...available, ...unavailable]

  const openViewer = (e, url, label) => {
    e.stopPropagation()
    setViewerImg(url)
    setViewerLabel(label)
  }

  return (
    <>
      <style>{CSS}</style>

      {viewerImg && (
        <div className="img-viewer" onClick={() => setViewerImg(null)}>
          <button className="img-viewer-close" onClick={() => setViewerImg(null)}>
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <img src={viewerImg} alt={viewerLabel} onClick={e => e.stopPropagation()} />
          {viewerLabel && <div className="img-viewer-caption">{viewerLabel}</div>}
        </div>
      )}

      <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="modal-box">

          <div className="modal-header">
            <div className="modal-header-deco1" />
            <div className="modal-header-deco2" />
            <div>
              <div className="modal-eyebrow">
                <div className="modal-eyebrow-dot" />
                SELECT ROOM
              </div>
              <h2 className="modal-title">Choose Your Room</h2>
            </div>
            <button className="modal-close" onClick={onClose}>
              <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div className="modal-filters">
            <div className="filter-row">
              {types.map(t => (
                <button key={t} className={`filter-btn${filter === t ? ' active' : ''}`} onClick={() => setFilter(t)}>{t}</button>
              ))}
            </div>
            <input className="modal-search" placeholder="Search room number or description…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="modal-stats">
            <span className="stat-pill avail">{available.length} Available</span>
            <span className="stat-pill occ">{unavailable.length} Occupied</span>
            <span className="stat-pill total">{filtered.length} Total</span>
          </div>

          <div className="modal-body">
            {loading ? (
              <div className="modal-loading">
                <div className="ld"><div/><div/><div/></div>
                <p>Loading rooms…</p>
              </div>
            ) : sorted.length === 0 ? (
              <div className="modal-empty">No rooms match your filter.</div>
            ) : (
              <div className="room-grid">
                {sorted.map(room => {
                  const avail    = room.status === 'available'
                  const selected = room.id === selectedId
                  return (
                    <div
                      key={room.id}
                      className={`room-card${selected ? ' selected' : ''}${!avail ? ' occupied' : ''}`}
                      onClick={() => avail && onSelect(room)}
                    >
                      {room.image_url ? (
                        <>
                          <img
                            className="room-card-img"
                            src={room.image_url}
                            alt={`Room ${room.room_number}`}
                          />
                          <button
                            className="room-card-img-btn"
                            onClick={e => openViewer(e, room.image_url, `Room ${room.room_number} · ${room.type}`)}
                          >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                            View
                          </button>
                        </>
                      ) : (
                        <div className="room-card-img-placeholder">
                          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                          No photo
                        </div>
                      )}

                      {selected && (
                        <div className="selected-check">
                          <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                      )}

                      <div className="room-card-body">
                        <span className={`room-status-badge${avail ? ' avail' : ' occ'}`}>
                          {avail ? 'Available' : 'Occupied'}
                        </span>

                        <div className="room-card-top">
                          <div>
                            <div className="room-num">Room {room.room_number}</div>
                            <div className="room-type-label">{room.type}</div>
                          </div>
                          <div className="room-price-wrap">
                            <div className="room-price">₱{Number(room.price).toLocaleString()}</div>
                            <div className="room-price-sub">/ night</div>
                          </div>
                        </div>

                        <div className="room-tags">
                          <span className="tag">{room.bed_type} Bed</span>
                          <span className="tag">Floor {room.floor}</span>
                          <span className="tag">Max {room.max_occupancy}</span>
                          <span className={`tag tag-type ${room.type.toLowerCase()}`}>{room.type}</span>
                        </div>

                        {room.description && <div className="room-desc">{room.description}</div>}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn-cancel" onClick={onClose}>Cancel</button>
          </div>

        </div>
      </div>
    </>
  )
}