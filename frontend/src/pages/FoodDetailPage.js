// src/pages/FoodDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Notification from '../components/Notification';
import { FOODS } from './HomePage';

const REVIEWS = [
  { name:'Priya R.', rating:5, text:'Absolutely delicious! Delivered piping hot. Will order again!', time:'2 hrs ago', avatar:'P' },
  { name:'Arjun M.', rating:4, text:'Great taste, generous portion. Delivery was quick too.', time:'5 hrs ago', avatar:'A' },
  { name:'Sneha K.', rating:5, text:'Best I\'ve had in Chennai. The spices are perfectly balanced!', time:'1 day ago', avatar:'S' },
  { name:'Karthik V.', rating:4, text:'Loved it! Packaging was neat and food was still warm.', time:'2 days ago', avatar:'K' },
];

export default function FoodDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  // Try to get food from route state first (instant), else find from FOODS array
  const [food] = useState(() => location.state?.food || FOODS.find(f => f.id === parseInt(id)) || null);
  const [isWished, setIsWished] = useState(false);
  const [showRecipe, setShowRecipe] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [notification, setNotification] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    if (!food) { navigate('/'); return; }
    const wl = JSON.parse(localStorage.getItem('fr_wishlist') || '[]');
    setIsWished(wl.some(f => f.id === food.id));
    window.scrollTo(0, 0);
  }, [food, navigate]);

  const notify = (msg, color = '#22c55e') => {
    setNotification({ msg, color });
    setTimeout(() => setNotification(null), 2800);
  };

  const handleToggleWish = () => {
    const wl = JSON.parse(localStorage.getItem('fr_wishlist') || '[]');
    if (isWished) {
      localStorage.setItem('fr_wishlist', JSON.stringify(wl.filter(f => f.id !== food.id)));
      setIsWished(false);
      notify('Removed from wishlist', '#ef4444');
    } else {
      localStorage.setItem('fr_wishlist', JSON.stringify([...wl, food]));
      setIsWished(true);
      notify('Added to wishlist 💖', '#ec4899');
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(food);
    notify(`🛒 ${qty}× ${food.name} added to cart!`, '#6366f1');
  };

  if (!food) return null;
  const recipe = food.recipe || [];

  const TABS = ['details', 'recipe', 'reviews'];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', fontFamily: "'Poppins',sans-serif", color: '#fff' }}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        .back-btn:hover{background:rgba(255,255,255,0.15)!important}
        .wish-btn:hover{transform:scale(1.1)}
        .tab:hover{color:#fff!important}
        .step-tab:hover{opacity:0.85}
        .qty-btn:hover{background:rgba(255,107,53,0.4)!important}
      `}</style>

      {notification && <Notification msg={notification.msg} color={notification.color} />}

      {/* BACK NAV */}
      <div style={{ padding: '16px 28px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="back-btn" onClick={() => navigate('/')}
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 50, padding: '9px 18px', color: '#fff', cursor: 'pointer', fontSize: 13, fontFamily: "'Poppins',sans-serif", transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6 }}>
          ← Back to Menu
        </button>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
          Menu → <span style={{ color: food.color }}>{food.category}</span> → {food.name}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ padding: '20px 28px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, animation: 'fadeUp 0.4s ease' }}>

        {/* LEFT — Image + Stats */}
        <div>
          {/* Food Image */}
          <div style={{ borderRadius: 24, overflow: 'hidden', height: 340, position: 'relative', background: `linear-gradient(135deg,${food.color}22,${food.color}44)`, marginBottom: 20, boxShadow: `0 20px 60px ${food.color}33` }}>
            {!imgErr ? (
              <img src={food.image} alt={food.name} onError={() => setImgErr(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120 }}>🍽️</div>
            )}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.4) 0%,transparent 50%)' }} />
            <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: '5px 12px', fontSize: 12, fontWeight: 600, color: food.color }}>{food.badge}</div>
            <div style={{ position: 'absolute', bottom: 14, left: 14, display: 'flex', gap: 8 }}>
              <span style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: '5px 10px', fontSize: 12, color: '#FFD93D', fontWeight: 600 }}>⚡ {food.delivery_time} min</span>
              <span style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: '5px 10px', fontSize: 12, color: 'rgba(255,255,255,0.85)' }}>🔥 {food.calories} cal</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              ['⚡ Delivery', `${food.delivery_time} min`, '#FFD93D'],
              ['⭐ Rating', `${food.rating}/5`, '#fbbf24'],
              ['🔥 Calories', `${food.calories} cal`, '#f97316'],
              ['💬 Reviews', food.reviews.toLocaleString(), '#86efac'],
            ].map(([k, v, c]) => (
              <div key={k} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: '14px 16px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>{k}</div>
                <div style={{ fontWeight: 700, fontSize: 18, color: c }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Similar items */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>You May Also Like</div>
            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 4 }}>
              {FOODS.filter(f => f.id !== food.id && f.category === food.category).slice(0, 3).concat(
                FOODS.filter(f => f.id !== food.id && f.category !== food.category).slice(0, 3)
              ).slice(0, 4).map(f => (
                <div key={f.id} onClick={() => navigate(`/food/${f.id}`, { state: { food: f } })}
                  style={{ minWidth: 120, background: 'rgba(255,255,255,0.06)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0, transition: 'all 0.2s' }}>
                  <div style={{ height: 70, background: `${f.color}22`, overflow: 'hidden' }}>
                    <img src={f.image} alt={f.name} onError={e => e.target.style.display = 'none'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '8px 10px' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
                    <div style={{ fontSize: 12, color: f.color, fontWeight: 700 }}>₹{f.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Details */}
        <div>
          {/* Tags */}
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 12 }}>
            {(food.tags || []).map(t => (
              <span key={t} style={{ background: `${food.color}22`, border: `1px solid ${food.color}44`, borderRadius: 20, padding: '3px 12px', fontSize: 11, color: food.color, fontWeight: 600 }}>{t}</span>
            ))}
          </div>

          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(24px,4vw,38px)', fontWeight: 800, margin: '0 0 6px', lineHeight: 1.2 }}>{food.name}</h1>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>🍴 {food.category} Cuisine</div>

          {/* Star Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 3 }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ fontSize: 18, color: i <= Math.round(food.rating) ? '#FFD93D' : 'rgba(255,255,255,0.15)' }}>★</span>
              ))}
            </div>
            <span style={{ fontWeight: 700, color: '#FFD93D' }}>{food.rating}</span>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>({food.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* TABS */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 4 }}>
            {TABS.map(tab => (
              <button key={tab} className="tab" onClick={() => setActiveTab(tab)}
                style={{ flex: 1, padding: '9px', background: activeTab === tab ? `linear-gradient(90deg,${food.color},${food.color}cc)` : 'transparent', border: 'none', borderRadius: 10, color: activeTab === tab ? '#fff' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontFamily: "'Poppins',sans-serif", fontWeight: 600, fontSize: 12, textTransform: 'capitalize', transition: 'all 0.25s' }}>
                {tab === 'details' ? '📋 Details' : tab === 'recipe' ? '📖 Recipe' : '⭐ Reviews'}
              </button>
            ))}
          </div>

          {/* TAB: DETAILS */}
          {activeTab === 'details' && (
            <div style={{ animation: 'fadeUp 0.3s ease' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>{food.description}</p>
              <h4 style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>🧾 Ingredients</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
                {(food.ingredients || []).map(ing => (
                  <span key={ing} style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '5px 12px', fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{ing}</span>
                ))}
              </div>
              <div style={{ background: `${food.color}11`, border: `1px solid ${food.color}33`, borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: food.color, marginBottom: 8 }}>Nutritional Info (per serving)</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[['Calories',`${food.calories} kcal`],['Protein','28g'],['Carbs','45g'],['Fat','18g']].map(([k,v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
                      <span>{k}</span><span style={{ fontWeight: 600, color: '#fff' }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: RECIPE */}
          {activeTab === 'recipe' && (
            <div style={{ animation: 'fadeUp 0.3s ease' }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 16 }}>Follow these {recipe.length} steps to make it at home:</p>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 16, scrollbarWidth: 'none' }}>
                {recipe.map((step, i) => (
                  <button key={i} className="step-tab" onClick={() => setCurrentStep(i)}
                    style={{ minWidth: 80, padding: '8px 14px', background: currentStep === i ? `linear-gradient(90deg,${food.color},${food.color}cc)` : 'rgba(255,255,255,0.07)', border: `1px solid ${currentStep === i ? food.color : 'rgba(255,255,255,0.1)'}`, borderRadius: 10, color: '#fff', cursor: 'pointer', fontFamily: "'Poppins',sans-serif", fontWeight: currentStep === i ? 700 : 400, fontSize: 12, whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                    Step {step.step_number}
                  </button>
                ))}
              </div>
              {recipe[currentStep] && (
                <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 18, padding: 22, border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                    <div style={{ width: 48, height: 48, background: `linear-gradient(135deg,${food.color},${food.color}88)`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, flexShrink: 0 }}>{recipe[currentStep].step_number}</div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{recipe[currentStep].title}</h3>
                      <span style={{ color: food.color, fontSize: 12 }}>⏱ {recipe[currentStep].time_required}</span>
                    </div>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 1.8, margin: '0 0 18px' }}>{recipe[currentStep].description}</p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {currentStep > 0 && (
                      <button onClick={() => setCurrentStep(s => s - 1)}
                        style={{ padding: '9px 16px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: '#fff', cursor: 'pointer', fontFamily: "'Poppins',sans-serif", fontSize: 13 }}>← Prev</button>
                    )}
                    {currentStep < recipe.length - 1 ? (
                      <button onClick={() => setCurrentStep(s => s + 1)}
                        style={{ padding: '9px 16px', background: `linear-gradient(90deg,${food.color},${food.color}cc)`, border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontWeight: 700, fontFamily: "'Poppins',sans-serif", fontSize: 13 }}>Next →</button>
                    ) : (
                      <span style={{ padding: '9px 16px', background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.4)', borderRadius: 10, color: '#86efac', fontSize: 12, fontWeight: 600 }}>✅ All done! Bon Appétit!</span>
                    )}
                  </div>
                </div>
              )}
              <div style={{ display: 'flex', gap: 5, marginTop: 14 }}>
                {recipe.map((_, i) => (
                  <div key={i} style={{ height: 4, flex: 1, borderRadius: 4, background: i <= currentStep ? food.color : 'rgba(255,255,255,0.12)', transition: 'background 0.3s' }} />
                ))}
              </div>
            </div>
          )}

          {/* TAB: REVIEWS */}
          {activeTab === 'reviews' && (
            <div style={{ animation: 'fadeUp 0.3s ease' }}>
              {REVIEWS.map((r, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: '14px 16px', marginBottom: 12, border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg,${food.color},${food.color}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{r.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{r.time}</div>
                    </div>
                    <div style={{ fontSize: 13, color: '#FFD93D' }}>{'★'.repeat(r.rating)}</div>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* PRICE + QTY + CART */}
          <div style={{ marginTop: 22, background: 'rgba(255,255,255,0.04)', borderRadius: 18, padding: '18px 20px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>Price per item</div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 800, color: food.color }}>₹{food.price}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.07)', borderRadius: 14, padding: '8px 14px' }}>
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{ width: 30, height: 30, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', cursor: 'pointer', color: '#fff', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>−</button>
                <span style={{ fontSize: 18, fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => q + 1)}
                  style={{ width: 30, height: 30, background: 'rgba(255,107,53,0.25)', border: '1px solid rgba(255,107,53,0.4)', borderRadius: '50%', cursor: 'pointer', color: '#FF6B35', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>+</button>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={handleAddToCart}
                style={{ flex: 1, padding: '13px', background: `linear-gradient(90deg,${food.color},${food.color}cc)`, border: 'none', borderRadius: 14, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 14, fontFamily: "'Poppins',sans-serif", boxShadow: `0 8px 24px ${food.color}44`, transition: 'all 0.2s' }}>
                🛒 Add {qty > 1 ? `${qty}×` : ''} to Cart — ₹{food.price * qty}
              </button>
              <button onClick={handleToggleWish}
                style={{ padding: '13px 16px', background: isWished ? '#ec4899' : 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.4)', borderRadius: 14, cursor: 'pointer', fontSize: 20, transition: 'all 0.2s' }}>
                {isWished ? '❤️' : '🤍'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
