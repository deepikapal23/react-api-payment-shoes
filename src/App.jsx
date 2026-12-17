import { useState } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, Footprints, ArrowRight, ArrowLeft, CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CartProvider, useCart } from './CartContext.jsx';

const shoes = [
  { id: 1, name: 'Cloud Runner', category: 'RUNNING • MEN', price: 2499, tag: 'BESTSELLER', color: 'Sand / White', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Street Classic', category: 'CASUAL • UNISEX', price: 1899, tag: 'NEW', color: 'White / Red', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Urban Flex', category: 'LIFESTYLE • MEN', price: 2199, color: 'Black / Grey', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Daily Move', category: 'SPORTS • WOMEN', price: 2799, color: 'Pink / Cream', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Retro Court', category: 'CASUAL • UNISEX', price: 1999, color: 'Blue / White', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Trail Pro', category: 'OUTDOOR • MEN', price: 3299, color: 'Olive / Black', image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85' }
];
const money = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

function Header() {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const jumpTo = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else { navigate('/'); window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100); }
  };
  return <header className="topbar">
    <Link className="brand" to="/"><span className="brand-icon"><Footprints size={21} /></span> stride<span className="brand-dot">.</span></Link>
    <nav><a href="#collection" onClick={e => { e.preventDefault(); jumpTo('collection'); }}>Collection</a><a href="#cart" onClick={e => { e.preventDefault(); jumpTo('cart'); }}>Your cart</a></nav>
    <a className="bag-link" href="#cart" onClick={e => { e.preventDefault(); jumpTo('cart'); }}><ShoppingBag size={18} /><span>{itemCount}</span></a>
  </header>;
}

function ShoeCard({ shoe }) {
  const { addToCart } = useCart();
  return <article className="shoe-card">
    <div className="shoe-image-wrap">{shoe.tag && <span className="tag">{shoe.tag}</span>}<img src={shoe.image} alt={shoe.name} /></div>
    <div className="shoe-info"><div><p className="category">{shoe.category}</p><h3>{shoe.name}</h3><p className="color-name">{shoe.color}</p></div>
      <div className="shoe-bottom"><strong>{money(shoe.price)}</strong><button className="add-button" onClick={() => addToCart(shoe)}>Add to cart <Plus size={16} /></button></div>
    </div>
  </article>;
}

function CartItem({ item }) {
  const { decreaseQuantity, increaseQuantity, removeFromCart } = useCart();
  return <div className="cart-item"><img src={item.image} alt={item.name} /><div className="cart-item-details"><h4>{item.name}</h4><p>{money(item.price)} each</p>
    <div className="quantity-control"><button aria-label={`Decrease ${item.name}`} onClick={() => decreaseQuantity(item.id)}><Minus size={14} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name}`} onClick={() => increaseQuantity(item)}><Plus size={14} /></button></div>
  </div><div className="cart-item-end"><strong>{money(item.price * item.quantity)}</strong><button className="remove-button" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.id)}><Trash2 size={15} /></button></div></div>;
}

function CartSummary({ payment = false }) {
  const { cart, cartTotal } = useCart();
  return <div className="cart-summary"><div className="summary-line"><span>Subtotal</span><strong>{money(cartTotal)}</strong></div><div className="summary-line delivery"><span>Delivery</span><strong>{cart.length ? 'FREE' : '—'}</strong></div><div className="summary-total"><span>Total</span><strong>{money(cartTotal)}</strong></div>
    {!payment && <Link className={`checkout-button ${cart.length === 0 ? 'disabled-link' : ''}`} aria-disabled={cart.length === 0} onClick={e => { if (!cart.length) e.preventDefault(); }} to="/payment">Proceed to payment <ArrowRight size={17} /></Link>}
    <p className="secure-note">{payment ? 'Review your order before continuing.' : 'A little comfort, just a few clicks away.'}</p>
  </div>;
}

function StorePage() {
  const { cart, itemCount } = useCart();
  return <div className="app-shell"><Header /><main>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h1>Every step<br /><em>starts here.</em></h1><p className="hero-description">Comfort that keeps up. Style that stands out. Find the pair that feels like you.</p><a className="shop-link" href="#collection">Explore collection <ArrowRight size={17} /></a></div>
      <div className="hero-art"><div className="hero-circle"></div><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=90" alt="Featured red sneaker" /><span className="hero-note">MADE TO<br />MOVE.</span></div><div className="hero-index">01 / 06</div></section>
    <div className="store-layout"><section className="collection" id="collection"><div className="section-heading"><div><p className="eyebrow">THE STRIDE EDIT</p><h2>Shop the collection</h2></div><span className="product-count">06 PRODUCTS</span></div><div className="shoe-grid">{shoes.map(shoe => <ShoeCard key={shoe.id} shoe={shoe} />)}</div></section>
      <aside className="cart-panel" id="cart"><div className="cart-heading"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping cart <span>({itemCount})</span></h2></div><ShoppingBag size={22} /></div>
        {cart.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={27} /></div><h3>Your cart is waiting</h3><p>Looks like you haven't added any shoes yet. Find your perfect pair!</p><a href="#collection">Browse shoes <ArrowRight size={15} /></a></div> : <div className="cart-items">{cart.map(item => <CartItem key={item.id} item={item} />)}</div>}
        <CartSummary /></aside></div></main><Footer /></div>;
}

function PaymentPage() {
  const { cart, cartTotal, itemCount } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [message, setMessage] = useState('');
  const [completed, setCompleted] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    if (!cart.length) return;
    setCompleted(true);
    setMessage('Demo payment successful! No real money has been charged.');
  };
  if (completed) return <div className="app-shell"><Header /><main className="payment-page"><section className="success-card"><CheckCircle2 size={54} /><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you!</h1><p>{message}</p><p className="success-total">Order total: <strong>{money(cartTotal)}</strong></p><button className="checkout-button" onClick={() => navigate('/')}>Continue shopping <ArrowRight size={17} /></button></section></main><Footer /></div>;
  return <div className="app-shell"><Header /><main className="payment-page"><div className="payment-title"><Link className="back-link" to="/"><ArrowLeft size={16} /> Return to shopping</Link><p className="eyebrow">ALMOST YOURS</p><h1>Payment <em>details.</em></h1><p>Review your cart and enter your card details below.</p></div>
    {cart.length === 0 ? <section className="empty-payment"><ShoppingBag size={38} /><h2>Your cart is empty</h2><p>Add a pair of shoes before proceeding to payment.</p><Link className="checkout-button" to="/">Return to shopping <ArrowRight size={17} /></Link></section> :
    <div className="payment-layout"><section className="payment-order"><div className="payment-section-heading"><div><p className="eyebrow">YOUR ORDER</p><h2>Cart summary <span>({itemCount} items)</span></h2></div><Link to="/" className="edit-cart-link">Edit cart</Link></div><div className="payment-items">{cart.map(item => <div className="payment-item" key={item.id}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>Qty: {item.quantity} · {money(item.price)} each</p></div><strong>{money(item.price * item.quantity)}</strong></div>)}</div><CartSummary payment /></section>
      <section className="payment-form-card"><div className="payment-form-heading"><div className="payment-icon"><CreditCard size={22} /></div><div><p className="eyebrow">SECURE CHECKOUT</p><h2>Credit / Debit Card</h2></div></div>
        <form onSubmit={submit} className="card-form"><label>Cardholder name<input name="name" value={form.name} onChange={update} placeholder="Name on card" autoComplete="cc-name" required /></label><label>Card number<input name="number" value={form.number} onChange={e => setForm({ ...form, number: e.target.value.replace(/\D/g, '').slice(0, 16) })} placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" minLength="16" maxLength="16" required /></label><div className="form-row"><label>Expiry date<input name="expiry" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value.replace(/[^\d/]/g, '').slice(0, 5) })} placeholder="MM/YY" autoComplete="cc-exp" pattern="(0[1-9]|1[0-2])/[0-9]{2}" required /></label><label>CVV<input name="cvv" type="password" value={form.cvv} onChange={e => setForm({ ...form, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })} placeholder="123" inputMode="numeric" autoComplete="cc-csc" minLength="3" maxLength="4" required /></label></div>
          <button className="checkout-button pay-button" type="submit">Pay {money(cartTotal)} <ArrowRight size={17} /></button>
        </form><p className="demo-warning"><ShieldCheck size={16} /> Demo only: card details are not sent or stored. No real payment is processed.</p>
      </section></div>}
  </main><Footer /></div>;
}

function Footer() { return <footer><span>stride<span className="brand-dot">.</span></span><p>STEP INTO YOUR OWN STYLE.</p><span>© 2026 STRIDE STORE</span></footer>; }

export default function App() {
  return <CartProvider><HashRouter><Routes><Route path="/" element={<StorePage />} /><Route path="/payment" element={<PaymentPage />} /></Routes></HashRouter></CartProvider>;
}
