import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {removeItem,updateQuantity} from '../store/CartSlice.jsx';
export default function CartItem({onContinueShopping}){
 const dispatch=useDispatch();
 const cartItems=useSelector(state=>state.cart.items);
 const calculateTotalCost=item=>item.price*item.quantity;
 const calculateTotalAmount=()=>cartItems.reduce((total,item)=>total+calculateTotalCost(item),0);
 const handleIncrement=item=>dispatch(updateQuantity({id:item.id,quantity:item.quantity+1}));
 const handleDecrement=item=>{if(item.quantity<=1)dispatch(removeItem(item.id));else dispatch(updateQuantity({id:item.id,quantity:item.quantity-1}));};
 const handleRemove=item=>dispatch(removeItem(item.id));
 const handleCheckout=()=>window.alert('Coming Soon');
 const handleContinueShopping=()=>{if(onContinueShopping)onContinueShopping();else window.location.hash='shop';};
 return <div className="cart-container"><h2>Shopping Cart</h2><h3>Total Cart Amount: SAR {calculateTotalAmount().toFixed(2)}</h3>
 {cartItems.length===0&&<p>Your cart is empty.</p>}
 <div className="cart-items">{cartItems.map(item=><article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-details"><h3>{item.name}</h3><p>Unit price: SAR {item.price.toFixed(2)}</p><div className="quantity-control"><button onClick={()=>handleDecrement(item)} aria-label="Decrease quantity">-</button><span>{item.quantity}</span><button onClick={()=>handleIncrement(item)} aria-label="Increase quantity">+</button></div><p>Total: SAR {calculateTotalCost(item).toFixed(2)}</p><button className="cart-item-delete" onClick={()=>handleRemove(item)}>Delete</button></div></article>)}</div>
 <button className="get-started-button primary-button" onClick={handleCheckout}>Checkout</button> <button className="get-started-button primary-button" onClick={handleContinueShopping}>Continue Shopping</button></div>;
}