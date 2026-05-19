// src/components/Navbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ searchQuery, setSearchQuery, wishlistCount, cartCount, onWishlistClick, onCartClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav style={{ background:'rgba(255,255,255,0.05)', backdropFilter:'blur(20px)', padding:'14px 28px', display:'flex', alignItems:'center', gap:'14px', borderBottom:'1px solid rgba(255,255,255,0.1)', position:'sticky', top:0, zIndex:100, flexWrap:'wrap' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'8px', flexShrink:0, cursor:'pointer' }} onClick={() => navigate('/')}>
        <span style={{ fontSize:'26px' }}>🍜</span>
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'22px', fontWeight:800, background:'linear-gradient(90deg,#FF6B35,#FFD93D)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>FoodRush</span>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.08)', borderRadius:'50px', padding:'7px 14px', border:'1px solid rgba(255,255,255,0.13)', flex:1, minWidth:'180px' }}>
        <span style={{ fontSize:'14px' }}>🔍</span>
        <input type="text" placeholder="Search food, cuisine, or ingredients..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          style={{ background:'none', border:'none', outline:'none', color:'#fff', fontSize:'13px', width:'100%', fontFamily:"'Poppins',sans-serif" }} />
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:'10px', flexShrink:0 }}>
        <button onClick={onWishlistClick}
          style={{ background:'rgba(236,72,153,0.2)', border:'1px solid rgba(236,72,153,0.4)', borderRadius:'50px', padding:'7px 14px', color:'#ec4899', cursor:'pointer', fontSize:'13px', fontWeight:600, fontFamily:"'Poppins',sans-serif", transition:'all 0.2s' }}>
          ❤️ {wishlistCount}
        </button>
        <button onClick={onCartClick}
          style={{ background:'rgba(99,102,241,0.2)', border:'1px solid rgba(99,102,241,0.4)', borderRadius:'50px', padding:'7px 14px', color:'#818cf8', cursor:'pointer', fontSize:'13px', fontWeight:600, fontFamily:"'Poppins',sans-serif", transition:'all 0.2s' }}>
          🛒 {cartCount}
        </button>
        <div style={{ display:'flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.08)', borderRadius:'50px', padding:'5px 12px', border:'1px solid rgba(255,255,255,0.13)' }}>
          <div style={{ width:'28px', height:'28px', borderRadius:'50%', background:'linear-gradient(135deg,#FF6B35,#FFD93D)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', fontWeight:700, color:'#fff' }}>
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span style={{ fontSize:'13px', fontWeight:500, color:'#fff' }}>{user?.name}</span>
        </div>
        <button onClick={() => { logout(); navigate('/login'); }}
          style={{ background:'none', border:'1px solid rgba(255,255,255,0.2)', borderRadius:'50px', padding:'5px 12px', color:'rgba(255,255,255,0.55)', cursor:'pointer', fontSize:'12px', fontFamily:"'Poppins',sans-serif", transition:'all 0.2s' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}
