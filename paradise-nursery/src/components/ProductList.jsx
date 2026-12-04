import React from 'react';

export const products = [
  { id: 1, name: 'Monstera Deliciosa', category: 'Statement plants', price: 89, description: 'Iconic split leaves that make a statement.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=85' },
  { id: 2, name: 'Snake Plant', category: 'Easy care', price: 59, description: 'A sculptural favourite for busy plant parents.', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=800&q=85' },
  { id: 3, name: 'Golden Pothos', category: 'Trailing plants', price: 45, description: 'Beautiful cascading vines for shelves.', image: 'https://images.unsplash.com/photo-1600411832986-5a447a9e6f3b?auto=format&fit=crop&w=800&q=85' },
  { id: 4, name: 'Rubber Plant', category: 'Statement plants', price: 79, description: 'Glossy deep-green leaves with presence.', image: 'https://images.unsplash.com/photo-1632207691143-643e2e2a6e4a?auto=format&fit=crop&w=800&q=85' },
  { id: 5, name: 'Peace Lily', category: 'Easy care', price: 69, description: 'Elegant foliage and graceful white blooms.', image: 'https://images.unsplash.com/photo-1597055181300-e3633a917d4b?auto=format&fit=crop&w=800&q=85' },
  { id: 6, name: 'String of Hearts', category: 'Trailing plants', price: 55, description: 'Delicate heart-shaped leaves on trailing stems.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=85' }
];

export default function ProductList({ onAddToCart, cartItems = [] }) {
  const [category, setCategory] = React.useState('All plants');
  const [search, setSearch] = React.useState('');
  const categories = ['All plants', 'Easy care', 'Statement plants', 'Trailing plants'];
  const visibleProducts = products.filter((product) =>
    (category === 'All plants' || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="shop section" id="shop">
      <div className="section-heading">
        <div><p className="eyebrow">FIND YOUR GREEN</p><h2>Plants for every space</h2></div>
        <label className="search-box"><span className="sr-only">Search plants</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search plants..." /></label>
      </div>
      <div className="filters" aria-label="Filter plants">
        {categories.map((item) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="product-grid">
        {visibleProducts.map((product) => {
          const quantity = cartItems.find((item) => item.id === product.id)?.quantity || 0;
          return <article className="product-card" key={product.id}>
            <div className="product-image"><img src={product.image} alt={product.name} loading="lazy" /><span className="product-tag">{product.category}</span></div>
            <div className="product-info"><div className="product-title-row"><h3>{product.name}</h3><strong>SAR {product.price}</strong></div><p>{product.description}</p>
              <button className="add-button" onClick={() => onAddToCart(product)}>{quantity ? `Add another · ${quantity} in cart` : 'Add to cart'} <span aria-hidden="true">+</span></button>
            </div>
          </article>;
        })}
        {visibleProducts.length === 0 && <p className="empty-state">No plants match your search. Try another name or category.</p>}
      </div>
    </section>
  );
}
