// src/components/CartPanel.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const RAZORPAY_KEY = 'rzp_test_SqJ5bD1qXj5wG4'; // Replace with your Razorpay test key

export default function CartPanel({ onClose, notify }) {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState('cart'); // cart | payment | processing
  const [payMethod, setPayMethod] = useState('');
  const [address, setAddress] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  const PROMOS = { 'FOODRUSH50': 50, 'WELCOME20': 20, 'SAVE10': 10 };
  const deliveryFee = cartTotal >= 299 ? 0 : 29;
  const tax = Math.round(cartTotal * 0.05);
  const finalTotal = cartTotal + deliveryFee + tax - Math.round(cartTotal * discount / 100);

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (PROMOS[code]) {
      setDiscount(PROMOS[code]);
      setPromoMsg(`✅ ${PROMOS[code]}% discount applied!`);
    } else {
      setPromoMsg('❌ Invalid promo code');
      setDiscount(0);
    }
  };

  const handleRazorpay = () => {
    if (!window.Razorpay) {
      // Load Razorpay script dynamically
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => openRazorpay();
      script.onerror = () => {
        notify('Razorpay failed to load. Using demo mode.', '#f59e0b');
        simulatePayment();
      };
      document.body.appendChild(script);
    } else {
      openRazorpay();
    }
  };

  const openRazorpay = () => {
    const options = {
      key: RAZORPAY_KEY,
      amount: finalTotal * 100, // in paise
      currency: 'INR',
      name: 'FoodRush',
      description: `Order of ${cart.length} item(s)`,
      image: 'https://via.placeholder.com/100x100?text=FR',
      handler: function (response) {
        // Payment success
        clearCart();
        onClose();
        navigate('/order-success', {
          state: {
            orderId: response.razorpay_payment_id || 'FR' + Date.now(),
            total: finalTotal,
            userName: user?.name,
            payMethod: 'Razorpay Online',
          }
        });
      },
      prefill: {
        name: user?.name || '',
        email: user?.email || '',
        contact: '9999999999',
      },
      notes: { address: address || 'FoodRush delivery' },
      theme: { color: '#FF6B35' },
      modal: {
        ondismiss: () => notify('Payment cancelled', '#ef4444'),
      },
    };
    try {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (e) {
      simulatePayment();
    }
  };

  const simulatePayment = () => {
    setStep('processing');
    setTimeout(() => {
      clearCart();
      onClose();
      navigate('/order-success', {
        state: {
          orderId: 'FR' + Date.now(),
          total: finalTotal,
          userName: user?.name,
          payMethod: payMethod === 'razorpay' ? 'Online Payment (Demo)' : payMethod === 'cod' ? 'Cash on Delivery' : 'UPI',
        }
      });
    }, 2500);
  };

  const handlePlaceOrder = () => {
    if (!payMethod) { notify('Please select a payment method', '#ef4444'); return; }
    if (cart.length === 0) { notify('Cart is empty!', '#ef4444'); return; }
    if (payMethod === 'razorpay') {
      handleRazorpay();
    } else {
      simulatePayment();
    }
  };

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 200, display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width: 420, background: 'linear-gradient(180deg,#1a1a2e,#16213e,#0f0c29)', height: '100%', overflowY: 'auto', fontFamily: "'Poppins',sans-serif", color: '#fff', boxShadow: '-12px 0 48px rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column' }}>

        <style>{`
          .pay-opt { border-radius: 14px; padding: 14px 16px; cursor: pointer; transition: all 0.25s; display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
          .pay-opt:hover { transform: translateX(4px); }
          .pay-opt.selected { border-width: 2px !important; }
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes checkPop { 0%{transform:scale(0)} 70%{transform:scale(1.3)} 100%{transform:scale(1)} }
          input::placeholder { color: rgba(255,255,255,0.3); }
          ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-thumb { background: #FF6B35; border-radius: 10px; }
        `}</style>

        {/* HEADER */}
        <div style={{ padding: '20px 22px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', position: 'sticky', top: 0, background: 'linear-gradient(180deg,#1a1a2e,#1a1a2e)', zIndex: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {step !== 'cart' && (
                <button onClick={() => setStep('cart')}
                  style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 30, height: 30, cursor: 'pointer', color: '#fff', fontSize: 16 }}>←</button>
              )}
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                {step === 'cart' ? '🛒 My Cart' : step === 'processing' ? '⏳ Processing...' : '💳 Payment'}
              </h2>
            </div>
            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 30, height: 30, cursor: 'pointer', color: '#fff', fontSize: 18 }}>×</button>
          </div>
          {/* Steps indicator */}
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {['Cart', 'Payment', 'Done'].map((s, i) => {
              const stepIdx = step === 'cart' ? 0 : step === 'payment' ? 1 : 2;
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: i <= stepIdx ? 'linear-gradient(135deg,#FF6B35,#FFD93D)' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff' }}>
                    {i < stepIdx ? '✓' : i + 1}
                  </div>
                  <span style={{ fontSize: 11, color: i <= stepIdx ? '#FFD93D' : 'rgba(255,255,255,0.3)', fontWeight: i <= stepIdx ? 600 : 400 }}>{s}</span>
                  {i < 2 && <div style={{ width: 20, height: 2, borderRadius: 2, background: i < stepIdx ? '#FF6B35' : 'rgba(255,255,255,0.1)' }} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* PROCESSING STATE */}
        {step === 'processing' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, border: '4px solid rgba(255,255,255,0.1)', borderTopColor: '#FF6B35', borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: 24 }} />
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Processing Payment...</h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Please wait, do not close this window</p>
          </div>
        )}

        {/* CART STEP */}
        {step === 'cart' && (
          <>
            <div style={{ flex: 1, padding: '16px 22px', overflowY: 'auto' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>Your cart is empty</p>
                  <button onClick={onClose} style={{ marginTop: 16, padding: '10px 22px', background: 'linear-gradient(90deg,#FF6B35,#FFD93D)', border: 'none', borderRadius: 12, color: '#fff', fontWeight: 700, cursor: 'pointer', fontFamily: "'Poppins',sans-serif" }}>Browse Menu</button>
                </div>
              ) : (
                <>
                  {cart.map(food => (
                    <div key={food.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                      <div style={{ width: 54, height: 54, borderRadius: 12, overflow: 'hidden', flexShrink: 0, background: `${food.color}22` }}>
                        <img src={food.image} alt={food.name} onError={e => e.target.style.display='none'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{food.name}</div>
                        <div style={{ fontSize: 13, color: food.color, fontWeight: 700 }}>₹{food.price} × {food.qty} = <span style={{ color: '#FFD93D' }}>₹{food.price * food.qty}</span></div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => updateQty(food.id, food.qty - 1)} style={{ width: 26, height: 26, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '50%', cursor: 'pointer', color: '#fff', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                        <span style={{ fontSize: 14, fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{food.qty}</span>
                        <button onClick={() => updateQty(food.id, food.qty + 1)} style={{ width: 26, height: 26, background: 'rgba(255,107,53,0.3)', border: '1px solid rgba(255,107,53,0.5)', borderRadius: '50%', cursor: 'pointer', color: '#FF6B35', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(food.id)} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, padding: '5px 9px', color: '#fca5a5', cursor: 'pointer', fontSize: 12 }}>✕</button>
                    </div>
                  ))}

                  {/* PROMO CODE */}
                  <div style={{ marginTop: 18, background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: 14, border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 10 }}>🎟️ Promo Code</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input value={promoCode} onChange={e => setPromoCode(e.target.value.toUpperCase())}
                        placeholder="e.g. FOODRUSH50"
                        onKeyDown={e => e.key === 'Enter' && applyPromo()}
                        style={{ flex: 1, padding: '9px 12px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: '#fff', fontSize: 13, outline: 'none', fontFamily: "'Poppins',sans-serif" }} />
                      <button onClick={applyPromo} style={{ padding: '9px 14px', background: 'linear-gradient(90deg,#FF6B35,#FFD93D)', border: 'none', borderRadius: 10, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 12, fontFamily: "'Poppins',sans-serif" }}>Apply</button>
                    </div>
                    {promoMsg && <div style={{ fontSize: 12, marginTop: 8, color: promoMsg.startsWith('✅') ? '#86efac' : '#fca5a5' }}>{promoMsg}</div>}
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 8 }}>Try: FOODRUSH50 · WELCOME20 · SAVE10</div>
                  </div>

                  {/* BILL SUMMARY */}
                  <div style={{ marginTop: 16, background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: 14, border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Bill Summary</div>
                    {[
                      ['Item Total', `₹${cartTotal}`],
                      ['Delivery Fee', deliveryFee === 0 ? <span style={{ color: '#22c55e', fontWeight: 700 }}>FREE</span> : `₹${deliveryFee}`],
                      ['GST (5%)', `₹${tax}`],
                      ...(discount > 0 ? [[`Promo (−${discount}%)`, <span style={{ color: '#22c55e' }}>−₹{Math.round(cartTotal * discount / 100)}</span>]] : []),
                    ].map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
                        <span>{k}</span><span>{v}</span>
                      </div>
                    ))}
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800 }}>
                      <span>Total</span><span style={{ color: '#FFD93D' }}>₹{finalTotal}</span>
                    </div>
                    {deliveryFee === 0 && <div style={{ fontSize: 11, color: '#86efac', marginTop: 6, textAlign: 'center' }}>🎉 You saved ₹29 on delivery!</div>}
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: '16px 22px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button onClick={() => setStep('payment')}
                  style={{ width: '100%', padding: '14px', background: 'linear-gradient(90deg,#FF6B35,#FFD93D)', border: 'none', borderRadius: 14, color: '#fff', fontWeight: 800, cursor: 'pointer', fontSize: 15, fontFamily: "'Poppins',sans-serif", boxShadow: '0 8px 24px rgba(255,107,53,0.4)' }}>
                  Proceed to Payment →
                </button>
              </div>
            )}
          </>
        )}

        {/* PAYMENT STEP */}
        {step === 'payment' && (
          <>
            <div style={{ flex: 1, padding: '20px 22px', overflowY: 'auto' }}>

              {/* Delivery Address */}
              <div style={{ marginBottom: 22 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.8)', marginBottom: 10 }}>📍 Delivery Address</div>
                <textarea value={address} onChange={e => setAddress(e.target.value)}
                  placeholder="Enter your full delivery address..."
                  style={{ width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, color: '#fff', fontSize: 13, outline: 'none', fontFamily: "'Poppins',sans-serif", resize: 'none', minHeight: 80, boxSizing: 'border-box' }} />
              </div>

              <div style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.8)', marginBottom: 14 }}>💳 Choose Payment Method</div>

              {/* COD */}
              <div className={`pay-opt ${payMethod === 'cod' ? 'selected' : ''}`}
                onClick={() => setPayMethod('cod')}
                style={{ border: `1px solid ${payMethod === 'cod' ? '#22c55e' : 'rgba(255,255,255,0.1)'}`, background: payMethod === 'cod' ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.04)' }}>
                <div style={{ width: 44, height: 44, background: 'rgba(34,197,94,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>💵</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: payMethod === 'cod' ? '#86efac' : '#fff' }}>Cash on Delivery</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Pay with cash when your order arrives</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${payMethod === 'cod' ? '#22c55e' : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: payMethod === 'cod' ? '#22c55e' : 'transparent' }}>
                  {payMethod === 'cod' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                </div>
              </div>

              {/* Razorpay */}
              <div className={`pay-opt ${payMethod === 'razorpay' ? 'selected' : ''}`}
                onClick={() => setPayMethod('razorpay')}
                style={{ border: `1px solid ${payMethod === 'razorpay' ? '#6366f1' : 'rgba(255,255,255,0.1)'}`, background: payMethod === 'razorpay' ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.04)' }}>
                <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#3395FF,#2268DD)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: '#fff' }}>R⚡</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: payMethod === 'razorpay' ? '#818cf8' : '#fff' }}>Razorpay — Online Payment</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>UPI · Cards · Wallets · Net Banking</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${payMethod === 'razorpay' ? '#6366f1' : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: payMethod === 'razorpay' ? '#6366f1' : 'transparent' }}>
                  {payMethod === 'razorpay' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                </div>
              </div>

              {/* UPI */}
              <div className={`pay-opt ${payMethod === 'upi' ? 'selected' : ''}`}
                onClick={() => setPayMethod('upi')}
                style={{ border: `1px solid ${payMethod === 'upi' ? '#fb923c' : 'rgba(255,255,255,0.1)'}`, background: payMethod === 'upi' ? 'rgba(251,146,60,0.12)' : 'rgba(255,255,255,0.04)' }}>
                <div style={{ width: 44, height: 44, background: 'rgba(251,146,60,0.25)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>📱</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: payMethod === 'upi' ? '#fb923c' : '#fff' }}>UPI / GPay / PhonePe</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Instant transfer from any UPI app</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${payMethod === 'upi' ? '#fb923c' : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: payMethod === 'upi' ? '#fb923c' : 'transparent' }}>
                  {payMethod === 'upi' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                </div>
              </div>

              {/* Order summary mini */}
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 14, marginTop: 10, border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 2 }}>Order Total ({cart.length} items)</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#FFD93D' }}>₹{finalTotal}</div>
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textAlign: 'right' }}>
                    {deliveryFee === 0 ? <span style={{ color: '#86efac' }}>Free delivery</span> : `+₹${deliveryFee} delivery`}
                    <br />Incl. 5% GST
                  </div>
                </div>
              </div>

              {/* Security note */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                <span>🔒</span>
                <span>Secured by 256-bit SSL encryption. Your payment info is never stored.</span>
              </div>
            </div>

            <div style={{ padding: '16px 22px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button onClick={handlePlaceOrder}
                style={{ width: '100%', padding: '15px', background: payMethod ? 'linear-gradient(90deg,#FF6B35,#FFD93D)' : 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 14, color: '#fff', fontWeight: 800, cursor: payMethod ? 'pointer' : 'not-allowed', fontSize: 15, fontFamily: "'Poppins',sans-serif", boxShadow: payMethod ? '0 8px 24px rgba(255,107,53,0.4)' : 'none', transition: 'all 0.3s' }}>
                {payMethod === 'cod' ? '🎉 Place Order (COD)' : payMethod === 'razorpay' ? '⚡ Pay ₹' + finalTotal + ' with Razorpay' : payMethod === 'upi' ? '📱 Pay ₹' + finalTotal + ' via UPI' : 'Select a payment method'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
