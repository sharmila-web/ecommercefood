// src/pages/OrderSuccessPage.js
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, total, userName, payMethod } = location.state || {};
  const [trackStep, setTrackStep] = useState(0);

  useEffect(() => {
    if (!orderId) { navigate('/'); return; }
    // Simulate order tracking progress
    const timers = [
      setTimeout(() => setTrackStep(1), 2000),
      setTimeout(() => setTrackStep(2), 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [orderId, navigate]);

  const steps = [
    { icon: '✅', label: 'Order Confirmed', desc: 'We received your order', done: true },
    { icon: '👨‍🍳', label: 'Preparing', desc: 'Chef is cooking your food', done: trackStep >= 1 },
    { icon: '🛵', label: 'Out for Delivery', desc: 'On the way to you', done: trackStep >= 2 },
    { icon: '🏠', label: 'Delivered', desc: 'Enjoy your meal!', done: false },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins',sans-serif", color: '#fff', padding: '40px 20px' }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes pop { 0%{transform:scale(0)} 70%{transform:scale(1.2)} 100%{transform:scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse3 { 0%,100%{box-shadow:0 0 0 0 rgba(255,107,53,0.4)} 50%{box-shadow:0 0 0 16px rgba(255,107,53,0)} }
        @keyframes confetti { 0%{transform:translateY(-10px) rotate(0deg); opacity:1} 100%{transform:translateY(100vh) rotate(720deg); opacity:0} }
        @keyframes trackPulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
      `}</style>

      {/* Confetti pieces */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: 'fixed', top: '-20px',
          left: `${Math.random() * 100}%`,
          width: 8, height: 8,
          background: ['#FF6B35','#FFD93D','#ec4899','#6366f1','#22c55e'][i % 5],
          borderRadius: i % 2 === 0 ? '50%' : '0',
          animation: `confetti ${2 + Math.random() * 3}s ease-in ${Math.random() * 2}s forwards`,
          pointerEvents: 'none', zIndex: 999,
        }} />
      ))}

      <div style={{ maxWidth: 560, width: '100%', animation: 'fadeUp 0.5s ease', textAlign: 'center' }}>

        {/* Success Icon */}
        <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg,#22c55e,#16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, margin: '0 auto 24px', animation: 'pop 0.6s ease, pulse3 2s ease 1s infinite', boxShadow: '0 0 40px rgba(34,197,94,0.4)' }}>
          🎉
        </div>

        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(28px,5vw,40px)', fontWeight: 800, marginBottom: 8 }}>Order Placed!</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, marginBottom: 6 }}>
          Hey <strong style={{ color: '#fff' }}>{userName || 'there'}</strong>, your food is being prepared with love! 🍽️
        </p>

        {/* Order info */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 28 }}>
          {orderId && (
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: '6px 16px', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
              Order <span style={{ color: '#FFD93D', fontWeight: 700 }}>#{orderId}</span>
            </div>
          )}
          {total && (
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: '6px 16px', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
              Paid <span style={{ color: '#22c55e', fontWeight: 700 }}>₹{total}</span>
            </div>
          )}
          {payMethod && (
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: '6px 16px', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
              via <span style={{ color: '#818cf8', fontWeight: 700 }}>{payMethod}</span>
            </div>
          )}
        </div>

        {/* ETA banner */}
        <div style={{ background: 'linear-gradient(90deg,rgba(255,107,53,0.2),rgba(255,217,61,0.2))', border: '1px solid rgba(255,107,53,0.3)', borderRadius: 16, padding: '14px 20px', marginBottom: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>⚡</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: '#FFD93D' }}>Estimated Delivery: 20–30 minutes</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>We'll notify you when your rider is nearby</div>
          </div>
        </div>

        {/* LIVE ORDER TRACKER */}
        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: '24px 20px', marginBottom: 28, border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20 }}>🔴 Live Order Tracking</div>
          <div style={{ position: 'relative' }}>
            {/* Track line */}
            <div style={{ position: 'absolute', top: 22, left: '12.5%', right: '12.5%', height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 3, zIndex: 0 }}>
              <div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg,#22c55e,#FF6B35)', width: `${(trackStep / 3) * 100}%`, transition: 'width 1s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
              {steps.map((step, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: step.done ? 'linear-gradient(135deg,#22c55e,#16a34a)' : 'rgba(255,255,255,0.08)',
                    border: `2px solid ${step.done ? '#22c55e' : 'rgba(255,255,255,0.15)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                    boxShadow: step.done ? '0 0 16px rgba(34,197,94,0.4)' : 'none',
                    transition: 'all 0.6s ease',
                    animation: i === trackStep && trackStep < 3 ? 'trackPulse 1.5s ease infinite' : 'none',
                  }}>{step.icon}</div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: step.done ? '#86efac' : 'rgba(255,255,255,0.4)' }}>{step.label}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tips while waiting */}
        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: '16px 20px', marginBottom: 28, border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>While You Wait 😄</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['🧴 Set the table','🎵 Put on music','📺 Pick a show','🥤 Pour a drink'].map(tip => (
              <span key={tip} style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: '5px 12px', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{tip}</span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => navigate('/')}
            style={{ padding: '13px 28px', background: 'linear-gradient(90deg,#FF6B35,#FFD93D)', border: 'none', borderRadius: 14, color: '#fff', fontWeight: 800, cursor: 'pointer', fontSize: 14, fontFamily: "'Poppins',sans-serif", boxShadow: '0 8px 24px rgba(255,107,53,0.4)' }}>
            🍽️ Order Again
          </button>
          <button onClick={() => navigate('/')}
            style={{ padding: '13px 28px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 14, fontFamily: "'Poppins',sans-serif" }}>
            ← Back to Menu
          </button>
        </div>

        <p style={{ marginTop: 24, fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          Need help? Contact us at <span style={{ color: '#FF6B35' }}>support@foodrush.in</span> or call <span style={{ color: '#FF6B35' }}>+91 98765 43210</span>
        </p>
      </div>
    </div>
  );
}
