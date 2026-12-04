import React from 'react';

export default function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <article className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-details">
        <h3>{item.name}</h3>
        <p>SAR {item.price} each</p>
        <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
          <button onClick={() => onQuantityChange(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
          <span>{item.quantity}</span>
          <button onClick={() => onQuantityChange(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div className="cart-item-end"><strong>SAR {(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button></div>
    </article>
  );
}
