// src/components/Footer.js
import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes('@')) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer style={{ background: 'linear-gradient(180deg,#0a0818,#0f0c29)', borderTop: '1px solid rgba(255,255,255,0.08)', fontFamily: "'Poppins',sans-serif", color: '#fff', marginTop: 0 }}>
      <style>{`
        .footer-link { color: rgba(255,255,255,0.55); text-decoration: none; font-size: 13px; transition: color 0.2s; display: block; margin-bottom: 10px; }
        .footer-link:hover { color: #FF6B35; }
        .social-btn { width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; transition: all 0.3s; text-decoration: none; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.06); }
        .social-btn:hover { transform: translateY(-3px) scale(1.1); background: rgba(255,107,53,0.3); border-color: #FF6B35; }
        .pay-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 10px 16px; display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: default; transition: all 0.3s; }
        .pay-card:hover { background: rgba(255,255,255,0.1); transform: translateY(-2px); border-color: rgba(255,107,53,0.4); }
        .sub-input::placeholder { color: rgba(255,255,255,0.35); }
        @keyframes pulse2 { 0%,100% { box-shadow: 0 0 0 0 rgba(255,107,53,0.4); } 50% { box-shadow: 0 0 0 12px rgba(255,107,53,0); } }
        .live-dot { animation: pulse2 2s infinite; }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
      `}</style>

      {/* NEWSLETTER STRIP */}
      <div style={{ background: 'linear-gradient(90deg,#FF6B35,#FFD93D,#FF6B35)', backgroundSize: '200% 100%', padding: '28px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 800, color: '#fff' }}>🎁 Get 20% OFF your next order!</h3>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>Subscribe for exclusive deals, new dishes & flash offers.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {subscribed ? (
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 12, padding: '12px 20px', fontSize: 14, fontWeight: 700, color: '#fff' }}>
              ✅ You're subscribed! Check your inbox.
            </div>
          ) : (
            <>
              <input className="sub-input" type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                style={{ padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(255,255,255,0.25)', color: '#fff', fontSize: 14, outline: 'none', fontFamily: "'Poppins',sans-serif", minWidth: 240 }} />
              <button onClick={handleSubscribe}
                style={{ padding: '12px 22px', background: '#fff', borderRadius: 12, border: 'none', color: '#FF6B35', fontWeight: 800, cursor: 'pointer', fontSize: 14, fontFamily: "'Poppins',sans-serif" }}>
                Subscribe →
              </button>
            </>
          )}
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div style={{ padding: '48px 40px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 36 }}>

        {/* BRAND COL */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 32 }}>🍜</span>
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 800, background: 'linear-gradient(90deg,#FF6B35,#FFD93D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FoodRush</span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.8, marginBottom: 20 }}>
            Delivering happiness one meal at a time. Fresh, fast & crafted with love by Chennai's finest chefs.
          </p>
          {/* Live status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 20, padding: '6px 14px', display: 'inline-flex', marginBottom: 20 }}>
            <div className="live-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontSize: 12, color: '#86efac', fontWeight: 600 }}>All systems live · Open 24/7</span>
          </div>
          {/* Social */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[{icon:'📘',label:'Facebook'},{icon:'📸',label:'Instagram'},{icon:'🐦',label:'Twitter'},{icon:'▶️',label:'YouTube'},{icon:'💼',label:'LinkedIn'}].map(s => (
              <a key={s.label} href="#" className="social-btn" title={s.label}>{s.icon}</a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: '#FFD93D', textTransform: 'uppercase', letterSpacing: 1 }}>Quick Links</h4>
          {['🏠 Home','🍽️ Full Menu','🎁 Offers & Deals','📖 Recipes','❤️ Wishlist','🛒 My Cart','📦 Track Order','👨‍🍳 Become a Chef'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>

        {/* SUPPORT */}
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: '#FFD93D', textTransform: 'uppercase', letterSpacing: 1 }}>Support</h4>
          {['💬 Live Chat','📞 Call Us','📧 Email Support','❓ FAQs','📋 Terms & Conditions','🔒 Privacy Policy','♻️ Refund Policy','📱 Download App'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>

        {/* CONTACT */}
        <div>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: '#FFD93D', textTransform: 'uppercase', letterSpacing: 1 }}>Contact Us</h4>
          {[
            { icon: '📍', text: '42 Anna Salai, Chennai\nTamil Nadu 600002, India' },
            { icon: '📞', text: '+91 98765 43210\n+91 44 2222 3333' },
            { icon: '📧', text: 'hello@foodrush.in\nsupport@foodrush.in' },
            { icon: '🕐', text: 'Mon–Sun: 8:00 AM – 12:00 AM\nDelivery: All hours' },
          ].map(c => (
            <div key={c.icon} style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{c.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{c.text}</span>
            </div>
          ))}
          {/* App download */}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 10, fontWeight: 600 }}>Download our app:</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['🍎 App Store','🤖 Play Store'].map(s => (
                <a key={s} href="#" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, padding: '8px 14px', fontSize: 12, color: '#fff', textDecoration: 'none', fontWeight: 600, transition: 'all 0.2s' }}>{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PAYMENT SECTION */}
      <div style={{ padding: '0 40px 32px' }}>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 32 }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 20, color: '#FFD93D', textTransform: 'uppercase', letterSpacing: 1, textAlign: 'center' }}>
            🔒 Secure Payment Methods
          </h4>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 24 }}>

            {/* Cash on Delivery */}
            <div className="pay-card" style={{ borderColor: 'rgba(34,197,94,0.4)', background: 'rgba(34,197,94,0.08)' }}>
              <span style={{ fontSize: 22 }}>💵</span>
              <div>
                <div style={{ color: '#86efac', fontSize: 13, fontWeight: 700 }}>Cash on Delivery</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>Pay when delivered</div>
              </div>
            </div>

            {/* Razorpay */}
            <div className="pay-card" style={{ borderColor: 'rgba(99,102,241,0.5)', background: 'rgba(99,102,241,0.1)' }}>
              <div style={{ background: 'linear-gradient(135deg,#3395FF,#2268DD)', borderRadius: 8, padding: '4px 8px', fontSize: 12, fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>R⚡</div>
              <div>
                <div style={{ color: '#818cf8', fontSize: 13, fontWeight: 700 }}>Razorpay</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>UPI · Cards · Wallets</div>
              </div>
            </div>

            {/* UPI */}
            <div className="pay-card" style={{ borderColor: 'rgba(251,146,60,0.4)', background: 'rgba(251,146,60,0.08)' }}>
              <span style={{ fontSize: 22 }}>📱</span>
              <div>
                <div style={{ color: '#fb923c', fontSize: 13, fontWeight: 700 }}>UPI / GPay</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>PhonePe · Paytm</div>
              </div>
            </div>

            {/* Credit/Debit */}
            <div className="pay-card" style={{ borderColor: 'rgba(236,72,153,0.4)', background: 'rgba(236,72,153,0.08)' }}>
              <span style={{ fontSize: 22 }}>💳</span>
              <div>
                <div style={{ color: '#f472b6', fontSize: 13, fontWeight: 700 }}>Credit / Debit</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>Visa · Mastercard · Rupay</div>
              </div>
            </div>

            {/* Net Banking */}
            <div className="pay-card" style={{ borderColor: 'rgba(251,191,36,0.4)', background: 'rgba(251,191,36,0.08)' }}>
              <span style={{ fontSize: 22 }}>🏦</span>
              <div>
                <div style={{ color: '#fbbf24', fontSize: 13, fontWeight: 700 }}>Net Banking</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>All major banks</div>
              </div>
            </div>

            {/* EMI */}
            <div className="pay-card" style={{ borderColor: 'rgba(167,139,250,0.4)', background: 'rgba(167,139,250,0.08)' }}>
              <span style={{ fontSize: 22 }}>📅</span>
              <div>
                <div style={{ color: '#a78bfa', fontSize: 13, fontWeight: 700 }}>No-Cost EMI</div>
                <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10 }}>0% interest options</div>
              </div>
            </div>

          </div>

          {/* Security badges */}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
            {[
              { icon: '🔐', text: '256-bit SSL Encryption' },
              { icon: '✅', text: 'PCI DSS Compliant' },
              { icon: '🛡️', text: '100% Secure Checkout' },
              { icon: '↩️', text: 'Easy Refunds' },
            ].map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                <span>{b.icon}</span>{b.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          © {new Date().getFullYear()} FoodRush Technologies Pvt. Ltd. · All rights reserved. Made with ❤️ in Chennai
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {['Privacy','Terms','Cookies','Sitemap'].map(l => (
            <a key={l} href="#" style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color='#FF6B35'} onMouseLeave={e => e.target.style.color='rgba(255,255,255,0.35)'}>{l}</a>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
          All services operational
        </div>
      </div>
    </footer>
  );
}
