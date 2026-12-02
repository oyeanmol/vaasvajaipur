import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/store/catalog';
import { BagContent } from '@/components/store/bag-content';
export const Route=createFileRoute('/cart')({head:()=>pageHead('Shopping bag','Your carefully chosen VAASVA pieces, ready for their next chapter.'),component:Cart});
function Cart(){return <main className="cart-page"><div className="page-intro"><span className="eyebrow">GOOD CHOICES, BEAUTIFUL MOMENTS</span><h1>Your shopping bag</h1></div><BagContent/></main>;}
