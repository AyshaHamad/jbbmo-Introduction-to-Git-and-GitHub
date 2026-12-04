import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, updateQuantity } from './store/CartSlice.js';
import AboutUs from './components/AboutUs.jsx';
import ProductList, { products } from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';

export default function App() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [cartOpen, setCartOpen] = React.useState(false);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return <div className="app-shell">
    <header className="site-header">
      <a className="brand" href="#home"><span className="brand-mark">✿</span><span>paradise<span className="brand-light">nursery</span><small>GROW A LITTLE HAPPINESS</small></span></a>
      <nav><a href="#home">Home</a><a href="#shop">Shop</a><a href="#about">Our story</a></nav>
      <button className="cart-toggle" onClick={() => setCartOpen(!cartOpen)} aria-label={`Shopping cart, ${itemCount} items`}>Bag <span>{itemCount}</span></button>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-content"><p className="eyebrow">BRING THE OUTSIDE IN</p><h1>Make room for<br /><em>something green.</em></h1><p>Thoughtful plants for happier homes. Find the perfect green companion for your space.</p><a className="primary-button" href="#shop">Shop the collection <span>→</span></a><div className="hero-note">A greener home starts here.</div></div>
        <div className="hero-photo" role="img" aria-label="Lush indoor plants in a bright living room"><div className="photo-caption">LIVE WELL. GROW WELL.</div></div>
      </section>
      <div className="benefits"><span>✳ Carefully selected plants</span><span>✳ Easy-care favourites</span><span>✳ Green living made simple</span></div>
      <ProductList products={products} cartItems={cartItems} onAddToCart={(product) => dispatch(addItem(product))} />
      <AboutUs />
      <section className="newsletter"><p className="eyebrow">A NOTE FROM NATURE</p><h2>Let good things grow.</h2><p>Bring a little more calm, colour, and life into your everyday.</p><a href="#shop" className="primary-button">Find your plant <span>→</span></a></section>
    </main>
    <footer><a className="brand footer-brand" href="#home">✿ paradise nursery</a><span>© 2026 Paradise Nursery. Grow a little happiness.</span></footer>
    {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
      <aside className="cart-panel" onClick={(e) => e.stopPropagation()} aria-label="Shopping cart">
        <div className="cart-header"><div><p className="eyebrow">YOUR GREEN PICKS</p><h2>Shopping bag ({itemCount})</h2></div><button className="close-cart" onClick={() => setCartOpen(false)} aria-label="Close cart">×</button></div>
        {cartItems.length === 0 ? <div className="cart-empty"><span>✿</span><h3>Your bag is waiting to bloom.</h3><p>Add a plant you love and it will appear here.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Explore plants</button></div> : <>
          <div className="cart-items">{cartItems.map((item) => <CartItem key={item.id} item={item} onRemove={(id) => dispatch(removeItem(id))} onQuantityChange={(id, quantity) => dispatch(updateQuantity({ id, quantity }))} />)}</div>
          <div className="cart-summary"><div><span>Subtotal</span><strong>SAR {subtotal.toFixed(2)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-button" onClick={() => window.alert('Thank you! Checkout is a demo for this project.')}>Continue to checkout</button><button className="continue-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
        </>}
      </aside>
    </div>}
  </div>;
}
