// src/components/WishlistPanel.js
import React from 'react';

export default function WishlistPanel({ wishlist, onClose, onRemove, onAddToCart }) {
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:200, display:'flex', justifyContent:'flex-end' }}>
      <div onClick={e => e.stopPropagation()}
        style={{ width:'380px', background:'linear-gradient(180deg,#1a1a2e,#16213e,#0f0c29)', height:'100%', padding:'24px', overflowY:'auto', fontFamily:"'Poppins',sans-serif", color:'#fff', boxShadow:'-12px 0 48px rgba(0,0,0,0.6)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'22px' }}>
          <h2 style={{ margin:0, fontSize:'19px', fontWeight:700 }}>My Wishlist ❤️</h2>
          <button onClick={onClose} style={{ background:'rgba(255,255,255,0.1)', border:'none', borderRadius:'50%', width:'32px', height:'32px', cursor:'pointer', color:'#fff', fontSize:'18px' }}>×</button>
        </div>

        {wishlist.length === 0 ? (
          <div style={{ textAlign:'center', padding:'60px 0', color:'rgba(255,255,255,0.4)' }}>
            <div style={{ fontSize:'52px', marginBottom:'12px' }}>💔</div>
            <p style={{ fontSize:15 }}>No wishlist items yet</p>
            <p style={{ fontSize:13, marginTop:8 }}>Tap the ❤️ on any dish to save it!</p>
          </div>
        ) : wishlist.map(food => (
          <div key={food.id} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'12px 0', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ width:'54px', height:'54px', borderRadius:'12px', overflow:'hidden', flexShrink:0, background:`${food.color}22` }}>
              <img src={food.image} alt={food.name} onError={e => e.target.style.display='none'} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:'14px', fontWeight:600, marginBottom:2 }}>{food.name}</div>
              <div style={{ fontSize:'13px', color:food.color, fontWeight:700 }}>₹{food.price}</div>
              <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.4)' }}>⚡ {food.delivery_time} min · ⭐ {food.rating}</div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              <button onClick={() => onAddToCart(food)}
                style={{ background:'rgba(99,102,241,0.2)', border:'1px solid rgba(99,102,241,0.4)', borderRadius:'8px', padding:'5px 9px', color:'#818cf8', cursor:'pointer', fontSize:'12px', fontFamily:"'Poppins',sans-serif" }}>+ Cart</button>
              <button onClick={() => onRemove(food)}
                style={{ background:'rgba(239,68,68,0.15)', border:'1px solid rgba(239,68,68,0.3)', borderRadius:'8px', padding:'5px 9px', color:'#fca5a5', cursor:'pointer', fontSize:'12px' }}>Remove</button>
            </div>
          </div>
        ))}

        {wishlist.length > 0 && (
          <div style={{ marginTop:20, textAlign:'center', fontSize:12, color:'rgba(255,255,255,0.3)' }}>
            {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
          </div>
        )}
      </div>
    </div>
  );
}
