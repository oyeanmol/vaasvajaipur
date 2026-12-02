import { createFileRoute,Link } from '@tanstack/react-router';
import { Heart } from 'lucide-react';
import { pageHead,products } from '@/lib/store/catalog';
import { useStore } from '@/components/store/store-context';
import { ProductGrid } from '@/components/store/product-card';
import { Button } from '@/components/ui/button';
export const Route=createFileRoute('/wishlist')({head:()=>pageHead('Your wishlist','Keep the VAASVA pieces you love close, all in one place.'),component:Wishlist});
function Wishlist(){const store=useStore();return <main className="section"><div className="page-intro"><span className="eyebrow">SAVED FOR A LITTLE LATER</span><h1>Your favourites</h1></div>{store.wishlist.length>0?<ProductGrid items={products.filter((product)=>store.wishlist.includes(product.id))}/>:<div className="empty-state"><Heart size={36}/><h2>Love at first sight?</h2><p>Save your favourite pieces here.</p><Button asChild><Link to="/shop">Find something to love</Link></Button></div>}</main>;}
