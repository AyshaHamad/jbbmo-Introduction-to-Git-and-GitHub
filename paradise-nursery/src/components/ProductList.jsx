import React, {useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {addItem} from '../store/CartSlice.jsx';
import CartItem from './CartItem.jsx';
const groups=[['Easy care',['Snake Plant','ZZ Plant','Spider Plant','Cast Iron Plant','Aloe Vera','Peace Lily']],['Statement plants',['Monstera Deliciosa','Rubber Plant','Fiddle Leaf Fig','Bird of Paradise','Calathea','Dracaena']],['Trailing plants',['Golden Pothos','String of Hearts','English Ivy','Philodendron','String of Pearls','Tradescantia']]];
const photos=['1614594975525-e45190c55d0b','1593691509543-c55fb32e5cee','1600411832986-5a447a9e6f3b','1632207691143-643e2e2a6e4a','1597055181300-e3633a917d4b','1501004318641-b39e6451bec6'];
export const plantsArray=groups.map(([category,names],g)=>({category,plants:names.map((name,i)=>({id:g*6+i+1,name,category,price:35+g*15+i*5,image:'https://images.unsplash.com/photo-'+photos[(i+g)%6]+'?auto=format&fit=crop&w=400&q=80',description:'Bring natural greenery into your home.'}))}));
export const products=plantsArray.flatMap(group=>group.plants);
export default function ProductList(){
 const dispatch=useDispatch();
 const cartItems=useSelector(state=>state.cart.items);
 const [page,setPage]=useState('plants');
 const addedToCart=Object.fromEntries(cartItems.map(item=>[item.name,true]));
 const calculateTotalQuantity=()=>cartItems.reduce((sum,item)=>sum+item.quantity,0);
 const handleAddToCart=plant=>{if(!addedToCart[plant.name])dispatch(addItem(plant));};
 const navigateHome=()=>{setPage('plants');window.location.hash='home';};
 return <section id="shop" className="shop section">
 <nav className="navbar" style={{display:'flex',gap:24,alignItems:'center',padding:16,background:'#254c36',color:'white'}}>
 <button onClick={navigateHome}>Home</button><button onClick={()=>setPage('plants')}>Plants</button>
 <button onClick={()=>setPage('cart')} aria-label="Shopping cart"><span className="cart-icon">🛒</span> Cart <span className="cart-quantity">{calculateTotalQuantity()}</span></button>
 </nav>
 {page==='cart'?<CartItem onContinueShopping={()=>setPage('plants')}/>:<><h2>Plants for every space</h2>{plantsArray.map(group=><section key={group.category}><h3>{group.category}</h3><div className="product-grid">{group.plants.map(plant=><article className="product-card" key={plant.id}><div className="product-image"><img src={plant.image} alt={plant.name}/></div><div className="product-info"><h3>{plant.name}</h3><p>{plant.description}</p><strong>SAR {plant.price}</strong><button className="add-button" disabled={!!addedToCart[plant.name]} onClick={()=>handleAddToCart(plant)}>{addedToCart[plant.name]?'Added to Cart':'Add to Cart'}</button></div></article>)}</div></section>)}</>}
 </section>;
}