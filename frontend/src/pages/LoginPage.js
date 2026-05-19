// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const FLOATS = ['🍕','🍜','🍔','🍣','🥗','🍛','🌮','🍱'];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!email || !password || (isRegister && !name)) { setError('All fields are required.'); return; }
    if (!email.includes('@')) { setError('Please enter a valid email.'); return; }
    if (password.length < 4) { setError('Password must be at least 4 characters.'); return; }
    setLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    const userName = isRegister ? name : email.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
    const token = btoa(`${email}:${Date.now()}`);
    login(token, { name: userName, email });
    navigate('/');
    setLoading(false);
  };

  const S = {
    page: { minHeight:'100vh', background:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', display:'flex', alignItems:'center', justifyContent:'center', padding:'20px', position:'relative', overflow:'hidden', fontFamily:"'Poppins',sans-serif" },
    card: { background:'rgba(255,255,255,0.06)', backdropFilter:'blur(24px)', borderRadius:'28px', padding:'44px 38px', width:'100%', maxWidth:'420px', border:'1px solid rgba(255,255,255,0.12)', boxShadow:'0 32px 80px rgba(0,0,0,0.5)', position:'relative', zIndex:2, color:'#fff' },
    label: { fontSize:'11px', color:'rgba(255,255,255,0.55)', fontWeight:600, letterSpacing:'1px', textTransform:'uppercase', display:'block', marginBottom:'8px' },
    input: { width:'100%', padding:'13px 14px 13px 42px', background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:'12px', color:'#fff', fontSize:'15px', outline:'none', fontFamily:"'Poppins',sans-serif", boxSizing:'border-box', transition:'border-color 0.2s' },
    btn: { width:'100%', padding:'14px', background:'linear-gradient(90deg,#FF6B35,#FFD93D)', border:'none', borderRadius:'14px', color:'#fff', fontWeight:800, cursor:'pointer', fontSize:'16px', fontFamily:"'Poppins',sans-serif", boxShadow:'0 8px 24px rgba(255,107,53,0.4)', transition:'all 0.3s' },
  };

  return (
    <div style={S.page}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        input::placeholder{color:rgba(255,255,255,0.3)!important}
        .login-input:focus{border-color:#FF6B35!important}
      `}</style>

      {FLOATS.map((e, i) => (
        <div key={i} style={{ position:'absolute', fontSize:'clamp(18px,3vw,38px)', opacity:0.08, animation:`float ${3+i*0.4}s ease-in-out infinite`, top:`${6+i*11}%`, [i%2===0?'left':'right']:`${3+i*2}%`, animationDelay:`${i*0.3}s`, zIndex:1 }}>{e}</div>
      ))}

      <div style={{...S.card, animation:'fadeUp 0.55s ease'}}>
        <div style={{ textAlign:'center', marginBottom:'32px' }}>
          <div style={{ fontSize:'54px', animation:'float 3s ease-in-out infinite', display:'block', marginBottom:'12px' }}>🍜</div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'34px', fontWeight:800, background:'linear-gradient(90deg,#FF6B35,#FFD93D)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', margin:'0 0 6px' }}>FoodRush</h1>
          <p style={{ color:'rgba(255,255,255,0.45)', fontSize:'14px', margin:0 }}>Your cravings, delivered fast 🚀</p>
        </div>

        {isRegister && (
          <div style={{ marginBottom:'16px' }}>
            <label style={S.label}>👤 Full Name</label>
            <div style={{ position:'relative' }}>
              <span style={{ position:'absolute', left:'13px', top:'50%', transform:'translateY(-50%)', fontSize:'16px' }}>👤</span>
              <input className="login-input" style={S.input} type="text" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
            </div>
          </div>
        )}

        <div style={{ marginBottom:'16px' }}>
          <label style={S.label}>📧 Email Address</label>
          <div style={{ position:'relative' }}>
            <span style={{ position:'absolute', left:'13px', top:'50%', transform:'translateY(-50%)', fontSize:'16px' }}>📧</span>
            <input className="login-input" style={S.input} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key==='Enter' && handleSubmit()} />
          </div>
        </div>

        <div style={{ marginBottom:'22px' }}>
          <label style={S.label}>🔒 Password</label>
          <div style={{ position:'relative' }}>
            <span style={{ position:'absolute', left:'13px', top:'50%', transform:'translateY(-50%)', fontSize:'16px' }}>🔒</span>
            <input className="login-input" style={{...S.input, paddingRight:'42px'}} type={showPwd?'text':'password'} placeholder="Min. 4 characters" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key==='Enter' && handleSubmit()} />
            <button onClick={() => setShowPwd(!showPwd)} style={{ position:'absolute', right:'13px', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', fontSize:'16px' }}>{showPwd?'🙈':'👁️'}</button>
          </div>
        </div>

        {error && (
          <div style={{ background:'rgba(239,68,68,0.15)', border:'1px solid rgba(239,68,68,0.4)', borderRadius:'10px', padding:'10px 14px', fontSize:'13px', color:'#fca5a5', marginBottom:'14px' }}>
            ⚠️ {error}
          </div>
        )}

        <button style={{...S.btn, opacity: loading ? 0.8 : 1}} onClick={handleSubmit} disabled={loading}>
          {loading ? '⏳ Please wait...' : isRegister ? '🎉 Create Account' : "🍽️ Let's Eat!"}
        </button>

        <div style={{ display:'flex', alignItems:'center', gap:10, margin:'20px 0', opacity:0.3 }}>
          <div style={{ flex:1, height:1, background:'#fff' }} />
          <span style={{ fontSize:12, color:'#fff' }}>or</span>
          <div style={{ flex:1, height:1, background:'#fff' }} />
        </div>

        <p style={{ textAlign:'center', fontSize:'14px', color:'rgba(255,255,255,0.5)', margin:0 }}>
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button style={{ background:'none', border:'none', color:'#FF6B35', cursor:'pointer', fontFamily:"'Poppins',sans-serif", fontSize:'14px', fontWeight:700, textDecoration:'underline' }}
            onClick={() => { setIsRegister(!isRegister); setError(''); }}>
            {isRegister ? 'Login' : 'Sign Up Free'}
          </button>
        </p>

        <p style={{ textAlign:'center', marginTop:'16px', fontSize:'11px', color:'rgba(255,255,255,0.25)', margin:'16px 0 0' }}>
          🔒 Your data is safe · No spam · Unsubscribe anytime
        </p>
      </div>
    </div>
  );
}
