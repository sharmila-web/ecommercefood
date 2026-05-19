// src/components/Notification.js
import React from 'react';

export default function Notification({ msg, color }) {
  return (
    <>
      <style>{`@keyframes slideInRight{from{transform:translateX(120px);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>
      <div style={{ position:'fixed', top:'18px', right:'18px', background:color, color:'#fff', padding:'12px 20px', borderRadius:'14px', fontWeight:600, fontSize:'13px', zIndex:9999, boxShadow:'0 8px 32px rgba(0,0,0,0.4)', fontFamily:"'Poppins',sans-serif", animation:'slideInRight 0.3s ease', maxWidth:'300px', lineHeight:1.4 }}>
        {msg}
      </div>
    </>
  );
}
