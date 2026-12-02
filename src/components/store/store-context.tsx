import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode, ReactElement } from 'react';
import { z } from 'zod';
import { toast } from 'sonner';
import { changeQuantity } from '@/lib/store/bag';
import type { BagItem } from '@/lib/store/bag';
import type { Product } from '@/lib/store/catalog';
interface Store {
 bag: ReadonlyArray<BagItem>; wishlist: ReadonlyArray<string>; recent: ReadonlyArray<string>; drawer: boolean;
 add: (product: Product,size:string,color:string,quantity?:number) => void;
 toggleWish:(id:string)=>void; setDrawer:(open:boolean)=>void; update:(index:number,quantity:number)=>void; remove:(index:number)=>void; clear:()=>void; view:(id:string)=>void;
}
const StoreContext = createContext<Store | null>(null);
const savedSchema=z.object({bag:z.array(z.object({id:z.string(),size:z.string(),color:z.string(),quantity:z.number().int().min(1).max(10)})),wishlist:z.array(z.string()),recent:z.array(z.string())});
export function StoreProvider({children}:{children:ReactNode}): ReactElement {
 const [bag,setBag]=useState<ReadonlyArray<BagItem>>([]); const [wishlist,setWishlist]=useState<ReadonlyArray<string>>([]); const [recent,setRecent]=useState<ReadonlyArray<string>>([]); const [drawer,setDrawer]=useState(false); const [ready,setReady]=useState(false);
 useEffect(()=>{try { const parsed=savedSchema.safeParse(JSON.parse(localStorage.getItem('vaasva-shopping') ?? '{}')); if(parsed.success){setBag(parsed.data.bag);setWishlist(parsed.data.wishlist);setRecent(parsed.data.recent);} } catch {localStorage.removeItem('vaasva-shopping');} setReady(true);},[]);
 useEffect(()=>{if(ready){localStorage.setItem('vaasva-shopping',JSON.stringify({bag,wishlist,recent}));}},[bag,wishlist,recent,ready]);
 function add(product:Product,size:string,color:string,quantity=1):void {setBag((current)=>{const existing=current.findIndex((item)=>item.id===product.id && item.size===size && item.color===color); if(existing>=0){const item=current[existing]; return changeQuantity(current,existing,(item?.quantity ?? 0)+quantity);} return [...current,{id:product.id,size,color,quantity}];});setDrawer(true);toast.success('Added to your bag');}
 function toggleWish(id:string):void {setWishlist((current)=>current.includes(id)?current.filter((entry)=>entry!==id):[...current,id]);}
 function view(id:string):void {setRecent((current)=>[id,...current.filter((entry)=>entry!==id)].slice(0,6));}
 return <StoreContext.Provider value={{bag,wishlist,recent,drawer,add,toggleWish,setDrawer,view,update:(index,quantity)=>{setBag((current)=>changeQuantity(current,index,quantity));},remove:(index)=>{setBag((current)=>current.filter((_,i)=>i!==index));},clear:()=>{setBag([]);}}}>{children}</StoreContext.Provider>;
}
export function useStore():Store {const store=useContext(StoreContext);if(store===null){throw new Error('Shopping provider is missing');}return store;}
