import { useState } from 'react'
import { supabase } from '../supabaseClient'
import RoomSelectModal from '../components/RoomSelectModal'
import RestaurantAddOnsModal from '../components/RestaurantAddOnsModal'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Roboto', sans-serif;
    background: #f2f5f3;
    min-height: 100vh;
  }

  .gr-wrap {
    min-height: 100vh;
    background: #f2f5f3;
  }

  .gr-hero {
    background: #07713c;
    padding: 0 0 64px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .gr-hero-deco-top {
    position: absolute;
    top: -40px; right: -40px;
    width: 180px; height: 180px;
    border-radius: 50%;
    border: 28px solid rgba(219,186,20,0.18);
    pointer-events: none;
  }

  .gr-hero-deco-top2 {
    position: absolute;
    top: 20px; right: 60px;
    width: 80px; height: 80px;
    border-radius: 50%;
    border: 12px solid rgba(219,186,20,0.12);
    pointer-events: none;
  }

  .gr-hero-deco-bl {
    position: absolute;
    bottom: -50px; left: -50px;
    width: 200px; height: 200px;
    border-radius: 50%;
    border: 32px solid rgba(219,186,20,0.10);
    pointer-events: none;
  }

  .gr-hero-deco-bl2 {
    position: absolute;
    bottom: 20px; left: 60px;
    width: 90px; height: 90px;
    border-radius: 50%;
    background: rgba(219,186,20,0.07);
    pointer-events: none;
  }

  .gr-hero-inner {
    position: relative;
    z-index: 1;
    padding: 48px 24px 0;
  }

  .gr-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(219,186,20,0.18);
    border: 1px solid rgba(219,186,20,0.45);
    border-radius: 100px;
    padding: 5px 14px;
    margin-bottom: 18px;
  }

  .gr-hero-badge-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: #dbba14;
    flex-shrink: 0;
  }

  .gr-hero-badge-text {
    font-size: .72rem;
    font-weight: 700;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: #dbba14;
  }

  .gr-hero-title {
    font-size: clamp(1.9rem, 5vw, 2.8rem);
    font-weight: 700;
    color: #fff;
    line-height: 1.15;
    margin-bottom: 10px;
    letter-spacing: -.01em;
  }

  .gr-hero-sub {
    font-size: .92rem;
    font-weight: 300;
    color: rgba(255,255,255,.6);
    max-width: 380px;
    margin: 0 auto;
    line-height: 1.65;
  }

  .gr-hero-medallion {
    width: 64px; height: 64px;
    border-radius: 50%;
    background: rgba(219,186,20,0.15);
    border: 2.5px solid rgba(219,186,20,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    position: relative;
  }

  .gr-hero-medallion::before {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 1.5px dashed rgba(219,186,20,0.25);
  }

  .gr-hero-medallion-icon {
    width: 28px; height: 28px;
    fill: #dbba14;
  }

  .gr-body {
    max-width: 680px;
    margin: -32px auto 0;
    padding: 0 16px 60px;
    position: relative;
    z-index: 1;
  }

  .gr-step-line {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  .gr-step-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: #dbba14;
    flex-shrink: 0;
    box-shadow: 0 0 0 3px rgba(219,186,20,0.2);
  }

  .gr-step-label {
    font-size: .7rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: #07713c;
  }

  .gr-card {
    background: #fff;
    border-radius: 16px;
    padding: 22px;
    margin-bottom: 14px;
    border: 1px solid #e3ece7;
  }

  .gr-card-title {
    font-size: .93rem;
    font-weight: 700;
    color: #07713c;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 12px;
    border-bottom: 1.5px solid #f0f5f2;
  }

  .gr-card-num {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: #07713c;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: .78rem;
    color: #fff;
    font-weight: 700;
    flex-shrink: 0;
    position: relative;
  }

  .gr-card-num::after {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 1.5px solid rgba(7,113,60,0.2);
  }

  .gr-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .gr-full { grid-column: 1 / -1; }

  .gr-label {
    display: block;
    font-size: .73rem;
    font-weight: 500;
    color: #4a6657;
    text-transform: uppercase;
    letter-spacing: .07em;
    margin-bottom: 5px;
  }

  .gr-req { color: #c62828; margin-left: 2px; }

  .gr-input {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid #d4e0da;
    border-radius: 10px;
    font-size: .9rem;
    font-family: 'Roboto', sans-serif;
    color: #1a2e24;
    background: #fafcfb;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }

  .gr-input:focus {
    border-color: #07713c;
    box-shadow: 0 0 0 3px rgba(7,113,60,0.1);
    background: #fff;
  }

  .gr-input::placeholder { color: #b5c9bf; }

  .gr-room-btn {
    width: 100%;
    padding: 11px 16px;
    border: 1.5px solid #d4e0da;
    border-radius: 10px;
    font-size: .9rem;
    font-family: 'Roboto', sans-serif;
    color: #1a2e24;
    background: #fafcfb;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: left;
    transition: border-color .2s, box-shadow .2s;
  }

  .gr-room-btn:hover, .gr-room-btn:focus {
    border-color: #07713c;
    box-shadow: 0 0 0 3px rgba(7,113,60,0.1);
    background: #fff;
    outline: none;
  }

  .gr-room-btn.has-value { color: #07713c; font-weight: 500; border-color: #07713c; background: #f2f8f5; }
  .gr-room-hint { font-size: .72rem; color: #999; font-style: italic; }

  .gr-selected-room {
    background: #f2f8f5;
    border: 1.5px solid #a8d4bc;
    border-radius: 12px;
    padding: 14px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    position: relative;
    overflow: hidden;
  }

  .gr-selected-room::after {
    content: '';
    position: absolute;
    right: -18px; top: 50%;
    transform: translateY(-50%);
    width: 70px; height: 70px;
    border-radius: 50%;
    background: rgba(219,186,20,0.08);
    pointer-events: none;
  }

  .gr-selected-room-left .room-num {
    font-size: 1.1rem;
    font-weight: 700;
    color: #07713c;
  }

  .gr-selected-room-left .room-meta {
    font-size: .76rem;
    color: #4a7a60;
    margin-top: 2px;
  }

  .gr-selected-room-right .room-price {
    font-size: 1.05rem;
    font-weight: 700;
    color: #07713c;
    text-align: right;
  }

  .gr-selected-room-right .room-price-sub {
    font-size: .7rem;
    color: #8aaa96;
    text-align: right;
  }

  .gr-date-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }

  .gr-summary-bar {
    background: #07713c;
    border-radius: 10px;
    padding: 13px 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 14px;
    position: relative;
    overflow: hidden;
  }

  .gr-summary-bar::before {
    content: '';
    position: absolute;
    right: -20px; top: -20px;
    width: 70px; height: 70px;
    border-radius: 50%;
    background: rgba(219,186,20,0.15);
    pointer-events: none;
  }

  .gr-summary-bar .left { color: rgba(255,255,255,.7); font-size: .86rem; position: relative; z-index: 1; }
  .gr-summary-bar .right { color: #dbba14; font-weight: 700; font-size: 1.05rem; position: relative; z-index: 1; }

  .gr-charge-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 9px 12px;
    background: #fafcfb;
    border: 1px solid #e3ece7;
    border-radius: 9px;
    margin-bottom: 6px;
  }

  .gr-charge-row.rst { background: #fffdf0; border-color: #f0de7a; }
  .gr-charge-name { font-size: .85rem; color: #1a2e24; display: flex; align-items: center; gap: 6px; }
  .gr-charge-amt  { font-size: .85rem; font-weight: 700; color: #07713c; }
  .gr-charge-del  { background: none; border: none; cursor: pointer; color: #e53935; padding: 2px; display: flex; align-items: center; margin-left: 8px; }

  .gr-add-row { display: flex; gap: 8px; align-items: center; margin-top: 10px; }

  .gr-add-input {
    flex: 1;
    padding: 9px 12px;
    border: 1.5px dashed #a8d4bc;
    border-radius: 9px;
    font-size: .85rem;
    font-family: 'Roboto', sans-serif;
    color: #1a2e24;
    outline: none;
    background: #fafcfb;
  }

  .gr-add-input:focus { border-color: #07713c; background: #fff; }
  .gr-add-input::placeholder { color: #b5c9bf; font-style: italic; }

  .gr-add-btn {
    padding: 9px 16px;
    background: #07713c;
    color: #fff;
    border: none;
    border-radius: 9px;
    cursor: pointer;
    font-weight: 700;
    font-size: .82rem;
    font-family: 'Roboto', sans-serif;
    white-space: nowrap;
    transition: background .15s;
  }

  .gr-add-btn:hover:not(:disabled) { background: #055e32; }
  .gr-add-btn:disabled { background: #ccc; cursor: not-allowed; }

  .gr-rst-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 16px;
    background: #fffdf0;
    border: 1.5px solid #dbba14;
    border-radius: 10px;
    cursor: pointer;
    font-size: .8rem;
    font-weight: 700;
    color: #7a6500;
    font-family: 'Roboto', sans-serif;
    position: relative;
    margin-bottom: 12px;
    transition: background .15s;
  }

  .gr-rst-btn:hover { background: #fff9d6; }

  .gr-rst-icon {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: #dbba14;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: .82rem;
    flex-shrink: 0;
  }

  .gr-rst-badge {
    position: absolute;
    top: -7px; right: -7px;
    background: #07713c;
    color: #fff;
    border-radius: 50%;
    width: 18px; height: 18px;
    font-size: .62rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gr-total-breakdown {
    background: #f2f8f5;
    border: 1.5px solid #a8d4bc;
    border-radius: 12px;
    padding: 14px 16px;
    margin-top: 14px;
  }

  .gr-breakdown-row {
    display: flex;
    justify-content: space-between;
    font-size: .84rem;
    color: #4a6657;
    margin-bottom: 6px;
  }

  .gr-breakdown-total {
    display: flex;
    justify-content: space-between;
    font-size: .96rem;
    font-weight: 700;
    color: #07713c;
    border-top: 1px solid #c0d8cb;
    padding-top: 8px;
    margin-top: 4px;
  }

  .gr-submit-btn {
    width: 100%;
    padding: 15px;
    background: #07713c;
    color: #fff;
    border: none;
    border-radius: 14px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 700;
    font-family: 'Roboto', sans-serif;
    transition: background .15s, transform .15s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 4px;
    letter-spacing: .01em;
    position: relative;
    overflow: hidden;
  }

  .gr-submit-btn::before {
    content: '';
    position: absolute;
    right: -24px; top: -24px;
    width: 80px; height: 80px;
    border-radius: 50%;
    background: rgba(219,186,20,0.18);
    pointer-events: none;
  }

  .gr-submit-btn:hover:not(:disabled) { background: #055e32; transform: translateY(-1px); }
  .gr-submit-btn:disabled { background: #aaa; cursor: not-allowed; transform: none; }

  .gr-submit-accent {
    width: 22px; height: 22px;
    border-radius: 50%;
    background: #dbba14;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: .75rem;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
  }

  .gr-submit-text { position: relative; z-index: 1; }

  .gr-success { text-align: center; padding: 40px 20px; }

  .gr-success-medallion {
    width: 80px; height: 80px;
    border-radius: 50%;
    background: #07713c;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 10px;
    position: relative;
  }

  .gr-success-medallion::before {
    content: '';
    position: absolute;
    inset: -7px;
    border-radius: 50%;
    border: 2px solid rgba(219,186,20,0.4);
  }

  .gr-success-medallion::after {
    content: '';
    position: absolute;
    inset: -14px;
    border-radius: 50%;
    border: 1.5px dashed rgba(219,186,20,0.2);
  }

  .gr-success-medallion-inner { font-size: 2rem; position: relative; z-index: 1; }

  .gr-success-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #07713c;
    margin-bottom: 8px;
    margin-top: 20px;
  }

  .gr-success-sub {
    font-size: .9rem;
    color: #5a7a68;
    line-height: 1.65;
    max-width: 340px;
    margin: 0 auto 24px;
    font-weight: 300;
  }

  .gr-success-ref {
    background: #f2f8f5;
    border: 1.5px solid #a8d4bc;
    border-radius: 12px;
    padding: 16px 24px;
    display: inline-block;
    position: relative;
    overflow: hidden;
  }

  .gr-success-ref::after {
    content: '';
    position: absolute;
    right: -14px; top: -14px;
    width: 56px; height: 56px;
    border-radius: 50%;
    background: rgba(219,186,20,0.12);
    pointer-events: none;
  }

  .gr-success-ref-label {
    font-size: .68rem;
    font-weight: 500;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: #8aaa96;
    margin-bottom: 4px;
  }

  .gr-success-ref-code {
    font-size: 1.15rem;
    font-weight: 700;
    color: #07713c;
    position: relative;
    z-index: 1;
  }

  .gr-new-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 20px;
    padding: 12px 24px;
    background: #07713c;
    color: #fff;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-size: .9rem;
    font-weight: 700;
    font-family: 'Roboto', sans-serif;
    transition: background .15s;
  }

  .gr-new-btn:hover { background: #055e32; }

  .gr-error {
    background: #fdecea;
    border: 1px solid #f5c6cb;
    border-radius: 10px;
    padding: 10px 14px;
    font-size: .84rem;
    color: #b71c1c;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @media (max-width: 480px) {
    .gr-grid-2 { grid-template-columns: 1fr; }
    .gr-date-grid { grid-template-columns: 1fr; }
    .gr-body { padding: 0 12px 48px; }
    .gr-card { padding: 16px 14px; }
    .gr-hero-inner { padding: 40px 20px 0; }
    .gr-add-row { flex-wrap: wrap; }
    .gr-add-input { flex: 1 1 120px; }
  }
`

function AddRequestRow({ onAdd }) {
  const [name, setName] = useState('')
  const handle = () => {
    if (!name.trim()) return
    onAdd({ id: Date.now(), name: name.trim(), amount: 0 })
    setName('')
  }

}

export default function GuestReservationPage() {
  const [form, setForm] = useState({
    guest_name: '', guest_email: '', guest_phone: '',
    check_in: '', check_out: '', notes: '',
  })
  const [selectedRoom, setSelectedRoom]     = useState(null)
  const [showRoomModal, setShowRoomModal]   = useState(false)
  const [showRstModal, setShowRstModal]     = useState(false)
  const [charges, setCharges]               = useState([])
  const [submitting, setSubmitting]         = useState(false)
  const [submitted, setSubmitted]           = useState(false)
  const [reservationRef, setReservationRef] = useState('')
  const [error, setError]                   = useState('')

  const restaurantCount = charges.filter(c => c.from_restaurant).length

  const nights = (form.check_in && form.check_out)
    ? Math.max(0, Math.round((new Date(form.check_out) - new Date(form.check_in)) / 86400000))
    : 0

  const roomTotal    = selectedRoom ? nights * parseFloat(selectedRoom.price) : 0
  const chargesTotal = charges.reduce((s, c) => s + parseFloat(c.amount || 0), 0)
  const grandTotal   = roomTotal + chargesTotal

  const handleSubmit = async () => {
    setError('')
    if (!form.guest_name.trim())  { setError('Please enter your full name.'); return }
    if (!form.guest_email.trim()) { setError('Please enter your email address.'); return }
    if (!selectedRoom)            { setError('Please select a room.'); return }
    if (!form.check_in)           { setError('Please select a check-in date.'); return }

    if (form.check_out && new Date(form.check_out) <= new Date(form.check_in)) {
      setError('Check-out must be after check-in.'); return
    }

    setSubmitting(true)

    try {
   const { data, error: insertErr } = await supabase
      .from('newGuest')
      .insert([{
        
        guest_name:         form.guest_name.trim(),
        guest_email:        form.guest_email.trim(),
        email:              form.guest_email.trim(),   
        guest_phone:        form.guest_phone.trim(),
        phone:              form.guest_phone.trim(),   
        room_id:            selectedRoom.id,
        room_number:        selectedRoom.room_number,
        room_type:          selectedRoom.type,
        bed_type:           selectedRoom.bed_type,
        floor:              selectedRoom.floor,
        price_per_night:    selectedRoom.price,
        check_in:           form.check_in,
        check_out:          form.check_out || null,
        nights:             nights || null,
        notes:              form.notes.trim() || null,
        total_amount:       roomTotal,
        additional_charges: JSON.stringify(charges),
        status:             'pending',
        source:             'guest_portal',
      }])
      .select('id')
      .single()
 

      if (insertErr) throw insertErr

      const reservationId = data.id
      const restaurantCharges = charges.filter(c => c.from_restaurant)

      if (restaurantCharges.length > 0) {
        const orderItems = restaurantCharges.map(c => ({
          id:       c.restaurant_item_id || c.id,
          name:     c.name.replace(/^\[Restaurant\] /, '').replace(/ ×\d+$/, ''),
          price:    c.unit_price || c.amount,
          qty:      c.qty || 1,
          subtotal: parseFloat(c.amount),
        }))
        const orderTotal = restaurantCharges.reduce((s, c) => s + parseFloat(c.amount), 0)

        await supabase.from('restaurant_orders').insert([{
          reservation_id: reservationId,
          guest_name:     form.guest_name.trim(),
          room_number:    String(selectedRoom.room_number),
          items:          orderItems,
          total_amount:   orderTotal,
          status:         'queued',
        }])
      }

      setReservationRef(`RES-${String(reservationId).slice(0, 8).toUpperCase()}`)
      setSubmitted(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setForm({ guest_name: '', guest_email: '', guest_phone: '', check_in: '', check_out: '', notes: '' })
    setSelectedRoom(null)
    setCharges([])
    setSubmitted(false)
    setReservationRef('')
    setError('')
  }

  if (submitted) {
    return (
      <>
        <style>{CSS}</style>
        <div className="gr-wrap">
          <div className="gr-hero">
            <div className="gr-hero-deco-top" />
            <div className="gr-hero-deco-top2" />
            <div className="gr-hero-deco-bl" />
            <div className="gr-hero-deco-bl2" />
            <div className="gr-hero-inner">
              <div className="gr-hero-badge">
                <div className="gr-hero-badge-dot" />
                <span className="gr-hero-badge-text">Reservation Confirmed</span>
              </div>
              <h1 className="gr-hero-title">You're All Set!</h1>
            </div>
          </div>
          <div className="gr-body">
            <div className="gr-card">
              <div className="gr-success">
                <div className="gr-success-medallion">
                  <span className="gr-success-medallion-inner">🎉</span>
                </div>
                <div className="gr-success-title">Reservation Received</div>
                <p className="gr-success-sub">
                  Thank you, <strong>{form.guest_name}</strong>! Your reservation has been submitted and is pending confirmation. Our team will reach out to you shortly.
                </p>
                <div className="gr-success-ref">
                  <div className="gr-success-ref-label">Your Reference</div>
                  <div className="gr-success-ref-code">{reservationRef}</div>
                </div>
                <br />
                <button className="gr-new-btn" onClick={resetForm}>+ Make Another Reservation</button>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="gr-wrap">

        <div className="gr-hero">
          <div className="gr-hero-deco-top" />
          <div className="gr-hero-deco-top2" />
          <div className="gr-hero-deco-bl" />
          <div className="gr-hero-deco-bl2" />
          <div className="gr-hero-inner">
            <div className="gr-hero-medallion">
              <svg className="gr-hero-medallion-icon" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
            </div>
            <div className="gr-hero-badge">
              <div className="gr-hero-badge-dot" />
              <span className="gr-hero-badge-text">Normi CHM Hotel Management System</span>
            </div>
            <h1 className="gr-hero-title">Book Your Stay</h1>
            <p className="gr-hero-sub">Fill in your details and we'll confirm your reservation shortly.</p>
          </div>
        </div>

        <div className="gr-body">

          {error && <div className="gr-error">⚠ {error}</div>}

          <div className="gr-step-line"><div className="gr-step-dot" /><span className="gr-step-label">Guest Information</span></div>
          <div className="gr-card">
            <div className="gr-card-title"><div className="gr-card-num">1</div>Guest Information</div>
            <div className="gr-grid-2">
              <div className="gr-full">
                <label className="gr-label">Full Name <span className="gr-req">*</span></label>
                <input className="gr-input" value={form.guest_name} onChange={e => setForm({ ...form, guest_name: e.target.value })} placeholder="e.g. Juan Dela Cruz" />
              </div>
              <div>
                <label className="gr-label">Email Address <span className="gr-req">*</span></label>
                <input type="email" className="gr-input" value={form.guest_email} onChange={e => setForm({ ...form, guest_email: e.target.value })} placeholder="your@email.com" />
              </div>
              <div>
                <label className="gr-label">Phone Number</label>
                <input className="gr-input" value={form.guest_phone} onChange={e => setForm({ ...form, guest_phone: e.target.value })} placeholder="+63 9XX XXX XXXX" />
              </div>
            </div>
          </div>

          <div className="gr-step-line"><div className="gr-step-dot" /><span className="gr-step-label">Room & Dates</span></div>
          <div className="gr-card">
            <div className="gr-card-title"><div className="gr-card-num">2</div>Room & Dates</div>

            <div>
              <label className="gr-label">Select Room <span className="gr-req">*</span></label>
              <button className={`gr-room-btn${selectedRoom ? ' has-value' : ''}`} onClick={() => setShowRoomModal(true)}>
                <span>
                  {selectedRoom
                    ? `Room ${selectedRoom.room_number} · ${selectedRoom.type} · Floor ${selectedRoom.floor}`
                    : <span style={{ color: '#b5c9bf', fontStyle: 'italic' }}>— Tap to browse available rooms —</span>
                  }
                </span>
                <span className="gr-room-hint">Browse ▾</span>
              </button>
            </div>

            {selectedRoom && (
              <div className="gr-selected-room">
                <div className="gr-selected-room-left">
                  <div className="room-num">Room {selectedRoom.room_number}</div>
                  <div className="room-meta">{selectedRoom.type} · Floor {selectedRoom.floor} · {selectedRoom.bed_type} Bed</div>
                </div>
                <div className="gr-selected-room-right">
                  <div className="room-price">₱{parseFloat(selectedRoom.price).toLocaleString()}</div>
                  <div className="room-price-sub">per night</div>
                </div>
              </div>
            )}

            <div className="gr-date-grid">
              <div>
                <label className="gr-label">Check-In Date <span className="gr-req">*</span></label>
                <input type="date" className="gr-input" value={form.check_in} min={new Date().toISOString().split('T')[0]} onChange={e => setForm({ ...form, check_in: e.target.value })} />
              </div>
              <div>
                <label className="gr-label">
                  Check-Out Date
                  <span style={{ fontSize: '.68rem', color: '#aaa', fontWeight: '400', marginLeft: '4px', textTransform: 'none', letterSpacing: 0 }}>(optional)</span>
                </label>
                <input type="date" className="gr-input" value={form.check_out} min={form.check_in || new Date().toISOString().split('T')[0]} onChange={e => setForm({ ...form, check_out: e.target.value })} />
              </div>
            </div>

            {selectedRoom && nights > 0 && (
              <div className="gr-summary-bar">
                <span className="left">{nights} night{nights !== 1 ? 's' : ''} × ₱{parseFloat(selectedRoom.price).toLocaleString()}</span>
                <span className="right">₱{roomTotal.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="gr-step-line"><div className="gr-step-dot" /><span className="gr-step-label">Additional Requests</span></div>
          <div className="gr-card">
            <div className="gr-card-title"><div className="gr-card-num">3</div>Additional Requests</div>

            <button className="gr-rst-btn" onClick={() => setShowRstModal(true)}>
              <div className="gr-rst-icon">🍽</div>
              Restaurant Pre-Order
              {restaurantCount > 0 && <span className="gr-rst-badge">{restaurantCount}</span>}
            </button>

            {restaurantCount > 0 && (
              <div style={{ background: '#fffdf0', border: '1px solid #f0de7a', borderRadius: '9px', padding: '9px 13px', marginBottom: '10px', fontSize: '.8rem', color: '#7a6500' }}>
                🍽 <strong>{restaurantCount} pre-order{restaurantCount !== 1 ? 's' : ''}</strong> — restaurant will be notified when you check in.
              </div>
            )}

            {charges.length > 0 && (
              <div style={{ marginBottom: '8px' }}>
                {charges.map(c => (
                  <div key={c.id} className={`gr-charge-row${c.from_restaurant ? ' rst' : ''}`}>
                    <span className="gr-charge-name">
                      {c.from_restaurant && <span>🍽</span>}
                      {c.name.replace(/^\[Restaurant\] /, '')}
                    </span>
                    <button className="gr-charge-del" onClick={() => setCharges(prev => prev.filter(x => x.id !== c.id))}>✕</button>
                  </div>
                ))}
              </div>
            )}

            <AddRequestRow onAdd={c => setCharges(prev => [...prev, c])} />
          </div>

          <div className="gr-step-line"><div className="gr-step-dot" /><span className="gr-step-label">Notes</span></div>
          <div className="gr-card">
            <div className="gr-card-title"><div className="gr-card-num">4</div>Notes</div>
            <textarea className="gr-input" rows={3} style={{ resize: 'vertical' }} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any special requests, preferences, or notes for our team..." />
          </div>

          {(grandTotal > 0 || charges.length > 0) && (
            <>
              <div className="gr-step-line"><div className="gr-step-dot" /><span className="gr-step-label">Bill Summary</span></div>
              <div className="gr-card">
                <div className="gr-card-title"><div className="gr-card-num">5</div>Bill Summary</div>
                <div className="gr-total-breakdown">
                  {selectedRoom && nights > 0 && (
                    <div className="gr-breakdown-row">
                      <span>Room {selectedRoom.room_number} × {nights} night{nights !== 1 ? 's' : ''}</span>
                      <span>₱{roomTotal.toLocaleString()}</span>
                    </div>
                  )}
                  {charges.filter(c => c.amount > 0).map(c => (
                    <div className="gr-breakdown-row" key={c.id}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {c.from_restaurant && '🍽'} {c.name.replace(/^\[Restaurant\] /, '')}
                      </span>
                      <span>₱{parseFloat(c.amount).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="gr-breakdown-total">
                    <span>Estimated Total</span>
                    <span>₱{grandTotal.toLocaleString()}</span>
                  </div>
                </div>
                <p style={{ fontSize: '.74rem', color: '#aaa', marginTop: '8px', fontStyle: 'italic' }}>* Payment will be collected at check-in or check-out.</p>
              </div>
            </>
          )}

          <button className="gr-submit-btn" onClick={handleSubmit} disabled={submitting}>
            <div className="gr-submit-accent">✓</div>
            <span className="gr-submit-text">{submitting ? 'Submitting...' : 'Submit Information'}</span>
          </button>

        </div>
      </div>

      {showRoomModal && (
        <RoomSelectModal
          selectedId={selectedRoom?.id}
          onSelect={r => { setSelectedRoom(r); setShowRoomModal(false); }}
          onClose={() => setShowRoomModal(false)}
        />
      )}

      {showRstModal && (
        <RestaurantAddOnsModal
          guestName={form.guest_name}
          roomNumber={selectedRoom?.room_number || ''}
          isCheckedIn={false}
          onClose={() => setShowRstModal(false)}
          onConfirm={(newCharges) => {
            const marked = newCharges.map(c => ({ ...c, from_restaurant: true }))
            setCharges(prev => [...prev, ...marked])
            setShowRstModal(false)
          }}
        />
      )}
    </>
  )
}