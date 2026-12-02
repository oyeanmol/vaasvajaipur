import { createFileRoute } from '@tanstack/react-router';
import { products,pageHead } from '@/lib/store/catalog';
import { ProductGrid } from '@/components/store/product-card';
export const Route=createFileRoute('/collections/$occasion')({head:({params})=>pageHead(`${params.occasion} edit`,`Discover pieces for ${params.occasion.toLowerCase()} moments, crafted by VAASVA Jaipur.`),component:Collection});
function Collection(){const {occasion}=Route.useParams();return <main className="section"><div className="page-intro"><span className="eyebrow">DRESS FOR YOUR MOMENTS</span><h1>The {occasion} Edit</h1><p>For memories in the making.</p></div><ProductGrid items={products.filter((product)=>product.occasion===occasion)}/></main>;}
