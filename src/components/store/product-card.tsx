import { useState } from 'react';
import type { ReactElement } from 'react';
import { Link } from '@tanstack/react-router';
import { Heart, Plus, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, discount } from '@/lib/store/catalog';
import type { Product } from '@/lib/store/catalog';
import { useStore } from './store-context';
export function ProductCard({product}:{product:Product}):ReactElement {
 const store=useStore(); const [quick,setQuick]=useState(false); const [size,setSize]=useState(product.sizes[0] ?? 'M');
 return <article className="product-card group">
 <div className="product-image"><Link to="/product/$id" params={{id:product.id}} aria-label={`View ${product.name}`}><img src={product.images[0]} alt={product.name} loading="lazy"/><img className="secondary-image" src={product.images[1]} alt={`${product.name}, alternate view`} loading="lazy"/></Link>
 <span className="product-badge">NEW IN</span><Button className={`wish-control ${store.wishlist.includes(product.id)?'is-saved':''}`} variant="ghost" size="icon" aria-label={`Wishlist ${product.name}`} onClick={()=>{store.toggleWish(product.id);}}><Heart/></Button>
 <div className="product-actions"><Button variant="secondary" onClick={()=>{setQuick(true);}}>Quick view <Plus size={14}/></Button><Button onClick={()=>{store.add(product,size,product.color);}}>Add to bag <Plus size={14}/></Button></div></div>
 <div className="product-info"><span className="fabric">{product.fabric}</span><Link to="/product/$id" params={{id:product.id}}>{product.name}</Link><div className="prices"><span>{money(product.price)}</span><s>{money(product.mrp)}</s><span className="discount">{discount(product)}% off</span></div><div className="product-options"><span className={`swatch swatch-${product.color.toLowerCase()}`} aria-label={product.color}/><span>{product.color}</span><span className="size-list">{product.sizes.join(' · ')}</span></div></div>
 {quick && <div className="modal-backdrop" onClick={()=>{setQuick(false);}}><section className="quick-modal" role="dialog" aria-modal="true" aria-label="Quick view" onClick={(event)=>{event.stopPropagation();}}><Button className="modal-close" variant="ghost" size="icon" aria-label="Close quick view" onClick={()=>{setQuick(false);}}><X/></Button><img src={product.images[0]} alt={product.name}/><div><span className="eyebrow">VAASVA JAIPUR</span><h2>{product.name}</h2><p>{product.fabric} · {product.color}</p><p className="text-xl">{money(product.price)}</p><label htmlFor={`size-${product.id}`}>Size</label><select id={`size-${product.id}`} value={size} onChange={(event)=>{setSize(event.target.value);}}>{product.sizes.map((entry)=><option key={entry}>{entry}</option>)}</select><Button className="w-full mt-6" onClick={()=>{store.add(product,size,product.color);setQuick(false);}}>Add to bag <Plus/></Button><Button variant="link" asChild><Link to="/product/$id" params={{id:product.id}}>View full details <ArrowRight/></Link></Button></div></section></div>}
 </article>;
}
export function ProductGrid({items}:{items:ReadonlyArray<Product>}):ReactElement {return <div className="product-grid">{items.map((product)=><ProductCard key={product.id} product={product}/>)}</div>;}
