import { useState } from 'react'
import { Icon } from '../components.jsx'
import { eTransferEmail, gifts, honeymoon, houseFund } from '../data/wedding.js'
import { percent } from '../lib.js'

// Demo checkout: nothing is charged. Connect a payment provider before going live.
function ChipInModal({ gift, onClose, onPay }) {
  const [amount, setAmount] = useState('')
  if (!gift) return null
  const remaining = gift.price - gift.raised

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-label={`Chip in to ${gift.name}`}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div className="box">
        {/* autoFocus moves keyboard focus into the dialog when it opens */}
        <button style={{ float: 'right' }} onClick={onClose} aria-label="Close" autoFocus>✕</button>
        <h3 style={{ fontSize: 30 }}>{gift.name}</h3>
        <p>${gift.raised} raised of ${gift.price} · ${remaining} remaining</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[50, 100, 250, 500].map((v) => (
            <button key={v} className="chip" onClick={() => setAmount(String(v))}>${v}</button>
          ))}
          <button className="chip" onClick={() => setAmount(String(remaining))}>Cover the rest (${remaining})</button>
        </div>
        <label htmlFor="ci-amount">Custom amount ($)</label>
        <input id="ci-amount" type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Any amount" />
        <label htmlFor="ci-name">Your name</label>
        <input id="ci-name" />
        <label htmlFor="ci-email">Email (for receipt)</label>
        <input id="ci-email" type="email" />
        <label htmlFor="ci-msg">Message (optional)</label>
        <textarea id="ci-msg" rows={2} />
        <button className="btn gold" style={{ width: '100%', marginTop: 12 }} onClick={() => onPay(parseFloat(amount) > 0 ? parseFloat(amount) : 100)}>
          Pay by Card (Demo)
        </button>
        <p style={{ fontSize: 12, color: 'var(--muted)' }}>Demo checkout — no real payment is taken. Connect Stripe to go live.</p>
      </div>
    </div>
  )
}

export default function Registry({ toast }) {
  const [giftList, setGiftList] = useState(() => [...gifts].sort((a, b) => b.star - a.star))
  const [trips, setTrips] = useState(honeymoon)
  const [fund, setFund] = useState(houseFund)
  const [active, setActive] = useState(null) // { kind, name, price, raised }
  const [showTransfer, setShowTransfer] = useState(false)
  const [transfer, setTransfer] = useState({ amount: '', name: '', email: '', msg: '' })
  const [pending, setPending] = useState([])

  const pay = (amount) => {
    const add = (list) => list.map((g) => (g.n === active.name ? { ...g, raised: g.raised + amount } : g))
    if (active.kind === 'gift') setGiftList(add)
    else if (active.kind === 'honey') setTrips(add)
    else setFund((f) => ({ ...f, raised: f.raised + amount }))
    setActive(null)
    toast(`Thank you! $${amount} chipped in (demo — no payment taken)`)
  }

  const open = (kind, item) => setActive({ kind, name: item.n, price: item.price, raised: item.raised })

  const reportTransfer = () => {
    const amt = parseFloat(transfer.amount)
    if (!(amt > 0) || !transfer.name.trim() || !transfer.email.trim()) return toast('Add the amount, your name and sending email')
    setPending((p) => [...p, { amt, name: transfer.name.trim() }])
    setTransfer({ amount: '', name: '', email: '', msg: '' })
    toast('Thanks — we will add it when it arrives')
  }
  const tf = (key) => (e) => setTransfer((t) => ({ ...t, [key]: e.target.value }))

  return (
    <section id="registry">
      <div className="wrap">
        <p className="eyebrow">Registry</p>
        <h2 className="sec-title">Group Gifting</h2>
        <p className="sec-sub">Chip in together — prices include 13% tax. Most Wanted gifts are shown first.</p>
        <div className="grid g3">
          {giftList.map((g) => {
            const pct = percent(g)
            return (
              <div className="card" key={g.n}>
                {g.star && <span className="pill"><Icon name="star" /> Most Wanted</span>}
                <h3>{g.n}</h3>
                <p>${g.price} incl. tax</p>
                <div className="progress"><i style={{ width: pct + '%' }} /></div>
                <p>${g.raised} raised ({pct}%){pct >= 100 ? ' · Fully funded' : ''}</p>
                <button className="btn small" disabled={pct >= 100} onClick={() => open('gift', g)}>Chip In</button>
              </div>
            )
          })}
        </div>
        <div className="grid g2" style={{ marginTop: 18 }}>
          <div className="card">
            <h3><Icon name="house" />House Down Payment Fund</h3>
            <div className="progress"><i style={{ width: percent(fund) + '%' }} /></div>
            <p>
              <b>${fund.raised.toLocaleString()}</b> of ${fund.price.toLocaleString()} · Pay by card, or in Canada by Interac
              e-Transfer (no fees) to <b>{eTransferEmail}</b>
            </p>
            <button className="btn small" onClick={() => open('cash', fund)}>Contribute by Card</button>{' '}
            <button className="btn light small" aria-expanded={showTransfer} onClick={() => setShowTransfer((s) => !s)}>Sent an e-Transfer?</button>
            {showTransfer && (
              <div>
                <label htmlFor="tf-amount">Amount</label>
                <input id="tf-amount" type="number" min="1" value={transfer.amount} onChange={tf('amount')} placeholder="100" />
                <label htmlFor="tf-name">Your name</label>
                <input id="tf-name" value={transfer.name} onChange={tf('name')} />
                <label htmlFor="tf-email">Sending email</label>
                <input id="tf-email" type="email" value={transfer.email} onChange={tf('email')} />
                <label htmlFor="tf-msg">Message (optional)</label>
                <textarea id="tf-msg" rows={2} value={transfer.msg} onChange={tf('msg')} />
                <button className="btn small" style={{ marginTop: 8 }} onClick={reportTransfer}>Let Us Know</button>
              </div>
            )}
            {pending.map((p, i) => (
              <p className="note" key={i}>Pending e-Transfer: ${p.amt} from {p.name} — added once it arrives</p>
            ))}
          </div>
          <div className="card">
            <h3><Icon name="plane" />Honeymoon Experiences</h3>
            {trips.map((t) => (
              <div key={t.n}>
                <p><b>{t.n}</b> — ${t.raised} / ${t.price}</p>
                <div className="progress"><i style={{ width: percent(t) + '%' }} /></div>
                <button className="btn light small" style={{ margin: '6px 0 12px' }} disabled={percent(t) >= 100} onClick={() => open('honey', t)}>
                  {percent(t) >= 100 ? 'Fully funded' : 'Fund This'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* key resets the amount field for each gift */}
      <ChipInModal key={active?.name} gift={active} onClose={() => setActive(null)} onPay={pay} />
    </section>
  )
}
