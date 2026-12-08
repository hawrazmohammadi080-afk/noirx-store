import { useState } from 'react';
const products = [
 {id:1,name:'NOIRX Oversized Hoodie',price:68,category:'هودی',img:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85'},
 {id:2,name:'Shadow Utility Jacket',price:115,category:'کت',img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85'},
 {id:3,name:'Essential Graphic Tee',price:35,category:'تی‌شرت',img:'https://images.unsplash.com/photo-152159國?auto=format&fit=crop&w=900&q=85'},
 {id:4,name:'Urban Cargo Pants',price:79,category:'شلوار',img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85'}
];
export default function App(){
 const [cart,setCart]=useState<number[]>([]); const [saved,setSaved]=useState<number[]>([]); const [filter,setFilter]=useState('همه');
 const shown=products.filter(p=>filter==='همه'||p.category===filter);
 return <main dir="rtl">
  <header><a className="brand" href="#">NOIR<span>X</span></a><nav><a href="#shop">فروشگاه</a><a href="#story">داستان ما</a><a href="#contact">تماس</a></nav><div className="actions">♡ {saved.length} <span>🛍 {cart.length}</span></div></header>
  <section className="hero"><div className="heroText"><p className="eyebrow">استایل خیابانی • نسل جدید</p><h1>فراتر از<br/><em>معمولی بودن.</em></h1><p>برای کسانی که قوانین خودشان را می‌سازند.</p><a className="cta" href="#shop">کالکشن را ببین ←</a></div><div className="heroArt"><div className="orbit"></div><div className="heroWord">NOIRX</div><div className="heroTag">DROP<br/>001 / 26</div></div></section>
  <section className="ticker"><span>OWN YOUR NIGHT ✦ NOIRX STREETWEAR ✦ OWN YOUR NIGHT ✦ NOIRX STREETWEAR ✦</span></section>
  <section id="shop" className="shop"><div className="sectionTop"><div><p className="eyebrow">DROP 001 — تازه رسیده</p><h2>انتخاب‌های <em>ویژه</em></h2></div><div className="filters">{['همه','هودی','کت','تی‌شرت','شلوار'].map(f=><button className={filter===f?'active':''} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div></div>
  <div className="grid">{shown.map(p=><article className="product" key={p.id}><div className="photo"><img src={p.img} alt={p.name}/><button className="heart" onClick={()=>setSaved(s=>s.includes(p.id)?s.filter(x=>x!==p.id):[...s,p.id])}>{saved.includes(p.id)?'♥':'♡'}</button><button className="add" onClick={()=>setCart(c=>[...c,p.id])}>+ افزودن به سبد</button></div><div className="productInfo"><span>{p.category}</span><h3>{p.name}</h3><b>€{p.price}</b></div></article>)}</div>
  </section>
  <section id="story" className="story"><p className="eyebrow">NO RULES. NO LIMITS.</p><h2>تاریکی، یک <em>بیانیه</em> است.</h2><p>NOIRX برای استایل‌هایی ساخته شده که حرفی برای گفتن دارند. ساده، جسور، ماندگار.</p></section>
  <footer id="contact"><a className="brand" href="#">NOIR<span>X</span></a><p>© 2026 NOIRX. همه حقوق محفوظ است.</p><p>این نسخه نمایشی فروشگاه است؛ پرداخت واقعی فعال نیست.</p></footer>
 </main>
}