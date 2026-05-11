import { useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[\d\s\-()]{7,15}$/

const PLANS = [
    {
        id: 'premium',
        title: 'Premium',
        tier: 'bronze',
        price: '9',
        tagline: 'Essential banking, refined.',
        features: [
            'Up to 5 transactions per day',
            'Daily limit €1,000',
            'Standard support',
            'Mobile & web access'
        ],
        link: 'https://shukubank.app/premium'
    },
    {
        id: 'delux',
        title: 'Delux',
        tier: 'silver',
        price: '29',
        badge: 'Most popular',
        tagline: 'Enhanced control, priority service.',
        features: [
            'Up to 20 transactions per day',
            'Daily limit €10,000',
            'Priority support',
            'Advanced analytics',
            'Travel insurance'
        ],
        link: 'https://shukubank.app/delux'
    },
    {
        id: 'super-delux',
        title: 'Super Delux',
        tier: 'gold',
        price: '99',
        tagline: 'Unrestricted, white-glove banking.',
        features: [
            'Unlimited transactions',
            'No fees, worldwide',
            'Dedicated personal manager',
            '24/7 concierge service',
            'Airport lounge access'
        ],
        link: 'https://shukubank.app/super-delux'
    }
]

function InfoPage() {
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    const emailValid = EMAIL_RE.test(email)
    const phoneValid = PHONE_RE.test(phone)
    const canSend = emailValid || phoneValid

    const handleSend = (plan) => {
        const target = emailValid ? email : phone
        alert(`${plan.title}: link sent to ${target}`)
    }

    return (
        <div className="plans-page">
            <div className="plans-header">
                <div className="plans-title">
                    <span className="eyebrow">Membership</span>
                    <h1>Choose the plan that fits your ambitions</h1>
                    <p>Enter your email or phone — we'll send the activation link directly.</p>
                </div>

                <div className="plans-contact">
                    <div className="input-wrapper">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="you@domain.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className={email && !emailValid ? 'input-error' : ''}
                        />
                        {email && !emailValid && <span className="error-msg">Invalid email</span>}
                    </div>

                    <div className="input-wrapper">
                        <label>Phone</label>
                        <input
                            type="tel"
                            placeholder="+43 ..."
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            className={phone && !phoneValid ? 'input-error' : ''}
                        />
                        {phone && !phoneValid && <span className="error-msg">Invalid phone</span>}
                    </div>
                </div>
            </div>

            <div className="plans-grid">
                {PLANS.map(plan => (
                    <article
                        key={plan.id}
                        className={`plan plan--${plan.tier} ${plan.badge ? 'plan--featured' : ''}`}
                    >
                        {plan.badge && <span className="plan-badge">{plan.badge}</span>}

                        <header className="plan-head">
                            <h2>{plan.title}</h2>
                            <p className="plan-tagline">{plan.tagline}</p>
                        </header>

                        <div className="plan-price">
                            <span className="price-currency">€</span>
                            <span className="price-amount">{plan.price}</span>
                            <span className="price-period">/month</span>
                        </div>

                        <ul className="plan-features">
                            {plan.features.map(f => (
                                <li key={f}>
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    {f}
                                </li>
                            ))}
                        </ul>

                        <div className="plan-meta">
                            <div><span>Email</span><b>{email || '—'}</b></div>
                            <div><span>Phone</span><b>{phone || '—'}</b></div>
                        </div>

                        <button
                            className="plan-cta"
                            disabled={!canSend}
                            onClick={() => handleSend(plan)}
                        >
                            Send link
                        </button>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default InfoPage