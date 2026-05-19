// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CartPanel from '../components/CartPanel';
import WishlistPanel from '../components/WishlistPanel';
import Notification from '../components/Notification';
import Footer from '../components/Footer';

export const FOODS = [
  { id:1, name:"Butter Chicken", category:"Indian", price:299, rating:4.8, reviews:2341, delivery_time:20, calories:450, badge:"🔥 Bestseller", tags:["Spicy","Creamy","Non-Veg"], description:"Tender chicken pieces in a rich, velvety tomato-butter sauce infused with aromatic spices. A classic North Indian dish served with buttery naan.", color:"#FF6B35", image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80", ingredients:["500g Chicken","200ml Cream","100g Butter","3 Tomatoes","Spices","Ginger-Garlic Paste"], recipe:[{step_number:1,title:"Marinate Chicken",description:"Mix chicken with yogurt, turmeric, red chili, and garam masala. Rest for 2 hours.",time_required:"2 hrs"},{step_number:2,title:"Prepare Tomato Base",description:"Sauté onions until golden, add ginger-garlic paste, cook tomatoes until oil separates.",time_required:"15 min"},{step_number:3,title:"Make Butter Sauce",description:"Blend tomato base smooth, add butter, cream, kasuri methi and simmer.",time_required:"10 min"},{step_number:4,title:"Combine & Serve",description:"Add chicken to sauce, simmer 5 minutes. Garnish with cream and cilantro.",time_required:"5 min"}]},
  { id:2, name:"Wood-fired Pizza", category:"Italian", price:449, rating:4.9, reviews:1876, delivery_time:25, calories:680, badge:"⭐ Chef's Pick", tags:["Vegetarian","Cheesy","Wood-fired"], description:"Hand-stretched sourdough base topped with San Marzano tomato sauce, fresh buffalo mozzarella, basil, and a luxurious truffle oil drizzle.", color:"#E63946", image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80", ingredients:["Sourdough Dough","San Marzano Tomatoes","Buffalo Mozzarella","Fresh Basil","Truffle Oil","Sea Salt"], recipe:[{step_number:1,title:"Prepare Dough",description:"Stretch sourdough dough into 12-inch circle on floured surface.",time_required:"5 min"},{step_number:2,title:"Apply Sauce",description:"Spread crushed San Marzano tomatoes evenly, leaving 1-inch border.",time_required:"2 min"},{step_number:3,title:"Add Toppings",description:"Tear mozzarella and distribute evenly. Season with sea salt and pepper.",time_required:"3 min"},{step_number:4,title:"Bake & Serve",description:"Bake at 280°C for 10 min. Drizzle truffle oil, top with fresh basil.",time_required:"10 min"}]},
  { id:3, name:"Dragon Roll Sushi", category:"Japanese", price:599, rating:4.7, reviews:987, delivery_time:35, calories:320, badge:"🆕 New", tags:["Raw","Gluten-Free","Premium"], description:"An inside-out roll with tempura shrimp and cucumber core, topped with avocado slices, tobiko, and sriracha mayo drizzle.", color:"#2D6A4F", image:"https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=500&q=80", ingredients:["Sushi Rice","Nori","Shrimp Tempura","Cucumber","Avocado","Tobiko","Sriracha Mayo"], recipe:[{step_number:1,title:"Prepare Sushi Rice",description:"Cook short-grain rice, season with rice vinegar, sugar and salt while warm.",time_required:"30 min"},{step_number:2,title:"Make Tempura Shrimp",description:"Coat shrimp in light tempura batter, fry at 180°C until golden.",time_required:"8 min"},{step_number:3,title:"Roll Inside-Out",description:"Spread rice on nori, flip, add shrimp and cucumber, roll tightly with mat.",time_required:"5 min"},{step_number:4,title:"Garnish & Slice",description:"Add tobiko and sriracha mayo. Slice into 8 pieces with wet sharp knife.",time_required:"3 min"}]},
  { id:4, name:"Smash BBQ Burger", category:"American", price:349, rating:4.6, reviews:3102, delivery_time:18, calories:780, badge:"🔥 Hot Deal", tags:["Beef","Smoky","Indulgent"], description:"Double smash patty with aged cheddar, caramelized onions, house-made pickles, crispy bacon, and signature smoke BBQ sauce in a brioche bun.", color:"#C77DFF", image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", ingredients:["Double Beef Patty","Aged Cheddar","Brioche Bun","Bacon","Caramelized Onions","BBQ Sauce","Pickles"], recipe:[{step_number:1,title:"Smash Patties",description:"Ball 100g beef, place on hot cast iron, smash thin, season generously with salt.",time_required:"3 min"},{step_number:2,title:"Add Cheese",description:"When edges crisp, add cheddar slice, cover 30 seconds to melt perfectly.",time_required:"1 min"},{step_number:3,title:"Cook Bacon",description:"Fry bacon until crispy, drain on paper towel.",time_required:"5 min"},{step_number:4,title:"Build Burger",description:"Layer: sauce, pickles, onions, double patty, bacon. Crown with bun top.",time_required:"2 min"}]},
  { id:5, name:"Açaí Power Bowl", category:"Healthy", price:279, rating:4.5, reviews:654, delivery_time:15, calories:290, badge:"💚 Healthy", tags:["Vegan","Antioxidant","Gluten-Free"], description:"Thick blended açaí base loaded with fresh banana, mango, granola, chia seeds, coconut flakes, and local honey drizzle.", color:"#7B2D8B", image:"https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&q=80", ingredients:["Açaí Packets","Frozen Banana","Mango","Granola","Chia Seeds","Coconut Flakes","Honey"], recipe:[{step_number:1,title:"Blend Base",description:"Blend frozen açaí packets with banana and minimal almond milk until thick.",time_required:"3 min"},{step_number:2,title:"Pour & Shape",description:"Pour thick blend into bowl, smooth top with back of spoon.",time_required:"1 min"},{step_number:3,title:"Add Granola",description:"Sprinkle granola in a strip across the center for crunch.",time_required:"1 min"},{step_number:4,title:"Finish",description:"Scatter chia seeds, coconut flakes. Drizzle honey in a zigzag.",time_required:"1 min"}]},
  { id:6, name:"Masala Dosa", category:"South Indian", price:149, rating:4.9, reviews:4521, delivery_time:12, calories:380, badge:"❤️ Local Fav", tags:["Vegan","Crispy","Traditional"], description:"Paper-thin fermented rice crepe filled with spiced potato masala, served with coconut chutney and hot sambar.", color:"#F4A261", image:"https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&q=80", ingredients:["Dosa Batter","Potatoes","Mustard Seeds","Curry Leaves","Turmeric","Coconut Chutney","Sambar"], recipe:[{step_number:1,title:"Ferment Batter",description:"Soak rice and urad dal overnight, grind smooth, ferment 8 hours.",time_required:"8 hrs"},{step_number:2,title:"Make Potato Filling",description:"Boil and mash potatoes, temper with mustard, curry leaves, onion and turmeric.",time_required:"15 min"},{step_number:3,title:"Spread Dosa",description:"Pour ladle of batter on hot griddle, spread in circles to paper-thin crepe.",time_required:"2 min"},{step_number:4,title:"Serve with Sides",description:"Add filling, fold dosa. Plate with coconut chutney and hot sambar.",time_required:"1 min"}]},
  { id:7, name:"Pad Thai Noodles", category:"Thai", price:329, rating:4.7, reviews:1203, delivery_time:22, calories:520, badge:"🌶️ Spicy Pick", tags:["Noodles","Tangy","Street Food"], description:"Stir-fried rice noodles with shrimp, tofu, bean sprouts, peanuts and tamarind sauce. Authentic Thai street food flavor.", color:"#F77F00", image:"https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&q=80", ingredients:["Rice Noodles","Shrimp","Tofu","Bean Sprouts","Peanuts","Tamarind Sauce","Egg"], recipe:[{step_number:1,title:"Soak Noodles",description:"Soak rice noodles in warm water for 30 minutes until pliable.",time_required:"30 min"},{step_number:2,title:"Stir-Fry Protein",description:"Fry tofu until golden, add shrimp and cook on high heat.",time_required:"5 min"},{step_number:3,title:"Add Noodles & Sauce",description:"Add noodles, tamarind sauce, fish sauce, sugar. Toss well.",time_required:"4 min"},{step_number:4,title:"Garnish & Serve",description:"Top with crushed peanuts, lime wedge, bean sprouts and chili.",time_required:"2 min"}]},
  { id:8, name:"Tiramisu", category:"Dessert", price:199, rating:4.8, reviews:876, delivery_time:10, calories:380, badge:"🍰 Sweet Treat", tags:["Coffee","Creamy","Italian"], description:"Classic Italian dessert with espresso-soaked ladyfingers, velvety mascarpone cream and a generous cocoa dust.", color:"#8B5E3C", image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80", ingredients:["Mascarpone","Ladyfingers","Espresso","Eggs","Sugar","Cocoa Powder"], recipe:[{step_number:1,title:"Make Cream",description:"Whisk egg yolks with sugar until pale, fold in mascarpone.",time_required:"10 min"},{step_number:2,title:"Dip Ladyfingers",description:"Quickly dip ladyfingers in strong espresso. Don't oversoak.",time_required:"2 min"},{step_number:3,title:"Layer",description:"Alternate layers of soaked fingers and mascarpone cream.",time_required:"5 min"},{step_number:4,title:"Chill & Serve",description:"Refrigerate 8 hours. Dust with cocoa powder before serving.",time_required:"8 hrs"}]},
  { id:9, name:"Grilled Salmon", category:"Healthy", price:649, rating:4.9, reviews:543, delivery_time:28, calories:410, badge:"🥇 Premium", tags:["Omega-3","Grilled","Keto"], description:"Atlantic salmon fillet with lemon herb crust, roasted asparagus and a rich garlic butter sauce.", color:"#E76F51", image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", ingredients:["Salmon Fillet","Lemon","Fresh Herbs","Asparagus","Garlic Butter","Capers"], recipe:[{step_number:1,title:"Marinate Salmon",description:"Coat with lemon juice, fresh herbs, salt and olive oil. Rest 30 min.",time_required:"30 min"},{step_number:2,title:"Grill",description:"Grill skin-side down 4 minutes, flip and cook 3 minutes.",time_required:"7 min"},{step_number:3,title:"Roast Asparagus",description:"Toss asparagus in olive oil, roast at 200°C for 12 minutes.",time_required:"12 min"},{step_number:4,title:"Plate",description:"Serve salmon over asparagus with garlic butter sauce and capers.",time_required:"2 min"}]},
  { id:10, name:"Chocolate Lava Cake", category:"Dessert", price:249, rating:4.9, reviews:1432, delivery_time:15, calories:490, badge:"🍫 Fan Fav", tags:["Chocolate","Warm","Indulgent"], description:"Warm dark chocolate cake with a flowing molten lava center, served with a scoop of vanilla bean ice cream.", color:"#3D1C02", image:"https://images.unsplash.com/photo-1602351447937-745cb720612f?w=500&q=80", ingredients:["Dark Chocolate 70%","Unsalted Butter","Eggs","Caster Sugar","Flour","Vanilla Ice Cream"], recipe:[{step_number:1,title:"Melt Chocolate",description:"Melt dark chocolate and butter together over double boiler.",time_required:"5 min"},{step_number:2,title:"Mix Batter",description:"Whisk eggs and sugar, fold in melted chocolate, then flour.",time_required:"5 min"},{step_number:3,title:"Bake",description:"Pour into greased ramekins, bake at 200°C for exactly 12 minutes.",time_required:"12 min"},{step_number:4,title:"Serve Immediately",description:"Invert onto plate, serve instantly with vanilla ice cream.",time_required:"1 min"}]},
  { id:11, name:"Chicken Shawarma", category:"Middle Eastern", price:219, rating:4.6, reviews:2109, delivery_time:20, calories:520, badge:"🌯 Street Hit", tags:["Wrap","Grilled","Spiced"], description:"Marinated chicken shawarma wrap with garlic sauce, pickles, fresh veggies and crispy fries in warm pita bread.", color:"#D4A017", image:"https://images.unsplash.com/photo-1628689469838-524a4a973b8e?w=500&q=80", ingredients:["Chicken","Pita Bread","Garlic Sauce","Pickles","Tomatoes","Fries","Shawarma Spices"], recipe:[{step_number:1,title:"Marinate Chicken",description:"Marinate chicken in shawarma spice blend overnight in fridge.",time_required:"8 hrs"},{step_number:2,title:"Grill Chicken",description:"Grill until charred on edges and fully cooked through.",time_required:"15 min"},{step_number:3,title:"Thinly Slice",description:"Slice chicken thinly against the grain while still hot.",time_required:"2 min"},{step_number:4,title:"Wrap & Serve",description:"Layer in warm pita with garlic sauce, pickles, veggies and fries.",time_required:"2 min"}]},
  { id:12, name:"Truffle Pasta", category:"Italian", price:499, rating:4.8, reviews:765, delivery_time:30, calories:620, badge:"✨ Luxe", tags:["Truffle","Creamy","Gourmet"], description:"Fresh tagliatelle in black truffle cream sauce with aged parmesan shavings and crispy pancetta.", color:"#6B4226", image:"https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80", ingredients:["Fresh Tagliatelle","Black Truffle","Heavy Cream","Parmesan","Pancetta","Garlic"], recipe:[{step_number:1,title:"Cook Pasta",description:"Cook fresh tagliatelle in generously salted boiling water.",time_required:"3 min"},{step_number:2,title:"Crisp Pancetta",description:"Fry diced pancetta until golden and crispy. Set aside.",time_required:"5 min"},{step_number:3,title:"Make Truffle Sauce",description:"Sauté garlic in butter, add cream and shaved truffle. Simmer.",time_required:"5 min"},{step_number:4,title:"Combine",description:"Toss pasta in sauce, top with parmesan shavings and pancetta.",time_required:"2 min"}]},
];

const CATS = ["All","Indian","Italian","Japanese","American","Healthy","South Indian","Thai","Dessert","Middle Eastern"];
const BANNERS = [
  { bg:"linear-gradient(135deg,#FF6B35,#FFD93D)", title:"50% OFF First Order! 🎉", sub:"Use code FOODRUSH50 at checkout", icon:"🎁" },
  { bg:"linear-gradient(135deg,#6366f1,#ec4899)", title:"Free Delivery Today 🚀", sub:"On all orders above ₹299", icon:"🛵" },
  { bg:"linear-gradient(135deg,#2D6A4F,#52b788)", title:"New: Sushi & Thai Range 🍱", sub:"Fresh daily, available from 11am", icon:"🆕" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, cartCount } = useCart();
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('fr_wishlist') || '[]'));
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [notification, setNotification] = useState(null);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const t = setInterval(() => setBannerIdx(i => (i+1) % BANNERS.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    localStorage.setItem('fr_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const notify = (msg, color='#22c55e') => {
    setNotification({msg, color});
    setTimeout(() => setNotification(null), 2800);
  };

  const isWished = id => wishlist.some(f => f.id === id);

  const toggleWish = (food, e) => {
    e && e.stopPropagation();
    setWishlist(prev => {
      const exists = prev.find(f => f.id === food.id);
      if (exists) { notify('Removed from wishlist','#ef4444'); return prev.filter(f => f.id !== food.id); }
      notify('Added to wishlist 💖','#ec4899'); return [...prev, food];
    });
  };

  const handleAddToCart = (food, e) => {
    e && e.stopPropagation();
    addToCart(food);
    notify(`🛒 ${food.name} added to cart!`, '#6366f1');
  };

  let filtered = FOODS.filter(f =>
    (activeCategory === 'All' || f.category === activeCategory) &&
    (f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     f.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
     f.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
  );
  if (sortBy === 'price_asc') filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sortBy === 'price_desc') filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sortBy === 'rating') filtered = [...filtered].sort((a,b) => b.rating - a.rating);
  if (sortBy === 'delivery') filtered = [...filtered].sort((a,b) => a.delivery_time - b.delivery_time);

  const banner = BANNERS[bannerIdx];

  return (
    <div style={{minHeight:'100vh', background:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', fontFamily:"'Poppins',sans-serif", color:'#fff'}}>
      <style>{`
        @keyframes bannerSlide{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .food-card{transition:all 0.3s ease;cursor:pointer;animation:fadeUp 0.4s ease}
        .food-card:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 28px 64px rgba(0,0,0,.6)!important}
        .food-card:hover .card-img{transform:scale(1.1)!important}
        .add-btn:hover{filter:brightness(1.15);transform:scale(1.04)}
        .wish-btn:hover{transform:scale(1.25)!important}
        ::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:#FF6B35;border-radius:10px}
        input::placeholder{color:rgba(255,255,255,.35)}
        select option{background:#1a1a2e;color:#fff}
      `}</style>

      <Navbar user={user} searchQuery={searchQuery} setSearchQuery={setSearchQuery} wishlistCount={wishlist.length} cartCount={cartCount} onWishlistClick={() => setShowWishlist(true)} onCartClick={() => setShowCart(true)} />
      {notification && <Notification msg={notification.msg} color={notification.color} />}

      {/* PROMO BANNER */}
      <div style={{margin:'20px 28px 0', background:banner.bg, borderRadius:22, padding:'20px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', animation:'bannerSlide 0.5s ease', boxShadow:'0 8px 32px rgba(0,0,0,0.3)', flexWrap:'wrap', gap:12}}>
        <div>
          <div style={{fontSize:'clamp(16px,3vw,24px)', fontWeight:800, marginBottom:4}}>{banner.title}</div>
          <div style={{fontSize:13, opacity:0.85}}>{banner.sub}</div>
        </div>
        <div style={{fontSize:52}}>{banner.icon}</div>
        <div style={{display:'flex', gap:8}}>
          {BANNERS.map((_,i) => <div key={i} onClick={() => setBannerIdx(i)} style={{width:i===bannerIdx?24:8, height:8, borderRadius:4, background:i===bannerIdx?'#fff':'rgba(255,255,255,0.4)', cursor:'pointer', transition:'all 0.3s'}} />)}
        </div>
      </div>

      {/* HERO */}
      <div style={{padding:'36px 32px 20px', textAlign:'center'}}>
        <div style={{fontSize:'11px', color:'#FFD93D', fontWeight:600, letterSpacing:'3px', textTransform:'uppercase', marginBottom:'10px'}}>✦ Delivering Joy, One Bite at a Time ✦</div>
        <h1 style={{fontFamily:"'Playfair Display',serif", fontSize:'clamp(28px,5vw,56px)', fontWeight:800, lineHeight:1.1, marginBottom:'14px'}}>
          Crave It.{' '}
          <span style={{background:'linear-gradient(90deg,#FF6B35,#FFD93D)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>Order It.</span>
          <br/>Devour It.
        </h1>
        <p style={{color:'rgba(255,255,255,0.55)', fontSize:'14px', maxWidth:'480px', margin:'0 auto 20px', lineHeight:1.7}}>
          100+ dishes from the world's finest cuisines — delivered hot, fresh & fast.
        </p>
      </div>

      {/* STATS */}
      <div style={{padding:'0 28px 24px', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12}}>
        {[{icon:'🚀',val:'18 min',label:'Fastest delivery'},{icon:'🍽️',val:'100+',label:'Menu items'},{icon:'⭐',val:'4.8',label:'Avg rating'},{icon:'👨‍🍳',val:'50+',label:'Expert chefs'}].map(s => (
          <div key={s.label} style={{background:'rgba(255,255,255,0.06)', borderRadius:16, padding:'14px 12px', textAlign:'center', border:'1px solid rgba(255,255,255,0.08)'}}>
            <div style={{fontSize:22, marginBottom:4}}>{s.icon}</div>
            <div style={{fontWeight:800, fontSize:17, color:'#FFD93D'}}>{s.val}</div>
            <div style={{fontSize:10, color:'rgba(255,255,255,0.5)', marginTop:2}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <div style={{padding:'0 28px 16px', display:'flex', gap:'10px', overflowX:'auto', scrollbarWidth:'none'}}>
        {CATS.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            style={{padding:'9px 18px', borderRadius:'50px', border:'none', cursor:'pointer', fontWeight:600, fontSize:'13px', whiteSpace:'nowrap', fontFamily:"'Poppins',sans-serif", transition:'all 0.3s',
              background:activeCategory===cat?'linear-gradient(90deg,#FF6B35,#FFD93D)':'rgba(255,255,255,0.08)',
              color:activeCategory===cat?'#fff':'rgba(255,255,255,0.7)',
              boxShadow:activeCategory===cat?'0 4px 20px rgba(255,107,53,0.4)':'none'}}>
            {cat}
          </button>
        ))}
      </div>

      {/* TOOLBAR */}
      <div style={{padding:'0 28px 18px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:10}}>
        <div style={{fontSize:13, color:'rgba(255,255,255,0.5)'}}>
          Showing <span style={{color:'#FFD93D', fontWeight:700}}>{filtered.length}</span> dishes
        </div>
        <div style={{display:'flex', gap:10, alignItems:'center'}}>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:10, color:'#fff', padding:'8px 12px', cursor:'pointer', fontFamily:"'Poppins',sans-serif", fontSize:13, outline:'none'}}>
            <option value="default">Sort: Default</option>
            <option value="rating">⭐ Top Rated</option>
            <option value="price_asc">₹ Price: Low → High</option>
            <option value="price_desc">₹ Price: High → Low</option>
            <option value="delivery">⚡ Fastest Delivery</option>
          </select>
          <button onClick={() => setViewMode(v => v==='grid'?'list':'grid')}
            style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:10, padding:'8px 12px', color:'#fff', cursor:'pointer', fontSize:16, transition:'all 0.2s'}}>
            {viewMode==='grid'?'▤':'⊞'}
          </button>
        </div>
      </div>

      {/* FOOD GRID / LIST */}
      <div style={{padding:'0 28px 60px', display:'grid', gridTemplateColumns:viewMode==='grid'?'repeat(auto-fill,minmax(280px,1fr))':'1fr', gap:'22px'}}>
        {filtered.length === 0 ? (
          <div style={{gridColumn:'1/-1', textAlign:'center', padding:'60px 0', color:'rgba(255,255,255,0.4)'}}>
            <div style={{fontSize:'48px', marginBottom:'12px'}}>🍽️</div>
            <p>No dishes found. Try a different search!</p>
          </div>
        ) : filtered.map(food => (
          viewMode === 'grid'
            ? <GridCard key={food.id} food={food} isWished={isWished(food.id)} onWish={e => toggleWish(food,e)} onCart={e => handleAddToCart(food,e)} onClick={() => navigate(`/food/${food.id}`, {state:{food}})} />
            : <ListCard key={food.id} food={food} isWished={isWished(food.id)} onWish={e => toggleWish(food,e)} onCart={e => handleAddToCart(food,e)} onClick={() => navigate(`/food/${food.id}`, {state:{food}})} />
        ))}
      </div>

      {showWishlist && <WishlistPanel wishlist={wishlist} onClose={() => setShowWishlist(false)} onRemove={f => toggleWish(f)} onAddToCart={f => handleAddToCart(f)} notify={notify} />}
      {showCart && <CartPanel onClose={() => setShowCart(false)} notify={notify} />}
      <Footer />
    </div>
  );
}

function GridCard({food, isWished, onWish, onCart, onClick}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  return (
    <div className="food-card" onClick={onClick}
      style={{background:'rgba(255,255,255,0.06)', borderRadius:'22px', overflow:'hidden', border:'1px solid rgba(255,255,255,0.1)', boxShadow:'0 4px 24px rgba(0,0,0,0.35)'}}>
      <div style={{height:'210px', position:'relative', background:`linear-gradient(135deg,${food.color}33,${food.color}55)`, overflow:'hidden'}}>
        {!imgErr && (
          <img src={food.image} alt={food.name} className="card-img"
            onLoad={() => setImgLoaded(true)} onError={() => setImgErr(true)}
            style={{width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s ease', opacity:imgLoaded?1:0}} />
        )}
        {!imgLoaded && !imgErr && (
          <div style={{position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:70, background:`linear-gradient(135deg,${food.color}22,${food.color}44)`}}>🍽️</div>
        )}
        {imgErr && (
          <div style={{width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:80}}>🍽️</div>
        )}
        <div style={{position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 55%)'}} />
        <div style={{position:'absolute', top:10, left:10, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(10px)', borderRadius:20, padding:'4px 10px', fontSize:11, fontWeight:600, color:food.color}}>{food.badge}</div>
        <button className="wish-btn" onClick={onWish}
          style={{position:'absolute', top:10, right:10, background:isWished?'#ec4899':'rgba(0,0,0,0.55)', backdropFilter:'blur(10px)', border:'none', borderRadius:'50%', width:34, height:34, cursor:'pointer', fontSize:16, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s'}}>
          {isWished?'❤️':'🤍'}
        </button>
        <div style={{position:'absolute', bottom:10, left:10, display:'flex', gap:6}}>
          <span style={{background:'rgba(0,0,0,0.6)', backdropFilter:'blur(10px)', borderRadius:20, padding:'3px 9px', fontSize:11, color:'#FFD93D', fontWeight:600}}>⚡ {food.delivery_time}m</span>
          <span style={{background:'rgba(0,0,0,0.6)', backdropFilter:'blur(10px)', borderRadius:20, padding:'3px 9px', fontSize:11, color:'rgba(255,255,255,0.85)'}}>🔥 {food.calories} cal</span>
        </div>
      </div>
      <div style={{padding:'14px 16px'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:5}}>
          <h3 style={{margin:0, fontSize:15, fontWeight:700, lineHeight:1.3}}>{food.name}</h3>
          <span style={{color:food.color, fontWeight:800, fontSize:16, flexShrink:0, marginLeft:8}}>₹{food.price}</span>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:9, fontSize:11, color:'rgba(255,255,255,0.55)'}}>
          <span style={{color:'#FFD93D'}}>{'★'.repeat(Math.round(food.rating))}{'☆'.repeat(5-Math.round(food.rating))}</span>
          <span>{food.rating} ({food.reviews.toLocaleString()})</span>
        </div>
        <div style={{display:'flex', gap:5, flexWrap:'wrap', marginBottom:12}}>
          {food.tags.map(t => <span key={t} style={{background:'rgba(255,255,255,0.08)', borderRadius:20, padding:'2px 8px', fontSize:11, color:'rgba(255,255,255,0.65)'}}>{t}</span>)}
        </div>
        <button className="add-btn" onClick={onCart}
          style={{width:'100%', padding:'11px', background:`linear-gradient(90deg,${food.color},${food.color}cc)`, border:'none', borderRadius:12, color:'#fff', fontWeight:700, cursor:'pointer', fontSize:13, fontFamily:"'Poppins',sans-serif", transition:'all 0.3s', boxShadow:`0 4px 16px ${food.color}44`}}>
          Add to Cart 🛒
        </button>
      </div>
    </div>
  );
}

function ListCard({food, isWished, onWish, onCart, onClick}) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <div className="food-card" onClick={onClick}
      style={{background:'rgba(255,255,255,0.06)', borderRadius:22, overflow:'hidden', border:'1px solid rgba(255,255,255,0.1)', display:'flex', boxShadow:'0 4px 24px rgba(0,0,0,0.35)'}}>
      <div style={{width:200, flexShrink:0, position:'relative', overflow:'hidden', background:`linear-gradient(135deg,${food.color}22,${food.color}44)`}}>
        {!imgErr
          ? <img src={food.image} alt={food.name} onError={() => setImgErr(true)} style={{width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s ease'}} />
          : <div style={{width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:60}}>🍽️</div>
        }
        <div style={{position:'absolute', top:10, left:10, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(10px)', borderRadius:20, padding:'3px 9px', fontSize:11, fontWeight:600, color:food.color}}>{food.badge}</div>
      </div>
      <div style={{padding:'18px 20px', flex:1, display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
        <div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:6}}>
            <div>
              <div style={{fontSize:11, color:food.color, fontWeight:600, marginBottom:3}}>{food.category}</div>
              <h3 style={{margin:0, fontSize:18, fontWeight:700}}>{food.name}</h3>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{color:food.color, fontWeight:800, fontSize:20}}>₹{food.price}</div>
              <div style={{fontSize:11, color:'rgba(255,255,255,0.5)'}}>⭐ {food.rating} ({food.reviews.toLocaleString()})</div>
            </div>
          </div>
          <p style={{fontSize:13, color:'rgba(255,255,255,0.6)', lineHeight:1.6, margin:'0 0 10px'}}>{food.description}</p>
          <div style={{display:'flex', gap:6, flexWrap:'wrap', marginBottom:12}}>
            {food.tags.map(t => <span key={t} style={{background:'rgba(255,255,255,0.08)', borderRadius:20, padding:'2px 8px', fontSize:11, color:'rgba(255,255,255,0.65)'}}>{t}</span>)}
          </div>
        </div>
        <div style={{display:'flex', gap:10, alignItems:'center', flexWrap:'wrap'}}>
          <button className="add-btn" onClick={onCart}
            style={{flex:1, padding:'10px', background:`linear-gradient(90deg,${food.color},${food.color}cc)`, border:'none', borderRadius:12, color:'#fff', fontWeight:700, cursor:'pointer', fontSize:13, fontFamily:"'Poppins',sans-serif", transition:'all 0.3s'}}>
            Add to Cart 🛒
          </button>
          <button className="wish-btn" onClick={onWish}
            style={{padding:'10px 14px', background:isWished?'#ec4899':'rgba(236,72,153,0.18)', border:'1px solid rgba(236,72,153,0.4)', borderRadius:12, cursor:'pointer', fontSize:18, transition:'all 0.2s'}}>
            {isWished?'❤️':'🤍'}
          </button>
          <span style={{background:'rgba(255,255,255,0.08)', borderRadius:20, padding:'6px 11px', fontSize:11, color:'rgba(255,255,255,0.7)'}}>⚡ {food.delivery_time}m</span>
          <span style={{background:'rgba(255,255,255,0.08)', borderRadius:20, padding:'6px 11px', fontSize:11, color:'rgba(255,255,255,0.7)'}}>🔥 {food.calories} cal</span>
        </div>
      </div>
    </div>
  );
}
