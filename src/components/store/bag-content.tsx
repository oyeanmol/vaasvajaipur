import type { ReactElement } from 'react';
import { Link } from '@tanstack/react-router';
import { Minus,Plus,Trash2,ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getProduct,money } from '@/lib/store/catalog';
import { subtotal } from '@/lib/store/bag';
import { useStore } from './store-context';
export function BagContent():ReactElement {
 const store=useStore();
 if(store.bag.length===0){return <div className="empty-state"><ShoppingBag size={36}/><h2>A little room for something lovely.</h2><p>Your bag is waiting for its first VAASVA piece.</p><Button asChild onClick={()=>{store.setDrawer(false);}}><Link to="/shop">Explore the collection</Link></Button></div>;}
 return <><div className="bag-items">{store.bag.map((item,index)=>{const product=getProduct(item.id);if(product===undefined){return null;}return <article className="bag-item" key={`${item.id}-${item.size}-${item.color}`}><Link to="/product/$id" params={{id:item.id}} onClick={()=>{store.setDrawer(false);}}><img src={product.images[0]} alt={product.name}/></Link><div><h3>{product.name}</h3><p>{item.color} / {item.size}</p><strong>{money(product.price)}</strong><div className="quantity"><Button variant="ghost" size="icon" aria-label={`Decrease ${product.name}`} onClick={()=>{store.update(index,item.quantity-1);}}><Minus/></Button><span>{item.quantity}</span><Button variant="ghost" size="icon" aria-label={`Increase ${product.name}`} onClick={()=>{store.update(index,item.quantity+1);}}><Plus/></Button></div></div><Button variant="ghost" size="icon" aria-label={`Remove ${product.name}`} onClick={()=>{store.remove(index);}}><Trash2/></Button></article>;})}</div><div className="bag-total"><div><span>Subtotal</span><strong>{money(subtotal(store.bag))}</strong></div><p>Shipping and discounts calculated at checkout.</p><Button className="w-full" asChild onClick={()=>{store.setDrawer(false);}}><Link to="/checkout">Continue to checkout <ShoppingBag/></Link></Button><Button className="w-full" variant="link" asChild onClick={()=>{store.setDrawer(false);}}><Link to="/cart">View shopping bag</Link></Button></div></>;
}
