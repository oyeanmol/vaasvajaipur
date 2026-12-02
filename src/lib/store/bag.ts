import { getProduct } from './catalog';
export interface BagItem { readonly id: string; readonly size: string; readonly color: string; readonly quantity: number; }
export function subtotal(items: ReadonlyArray<BagItem>): number { return items.reduce((sum,item) => sum+(getProduct(item.id)?.price ?? 0)*item.quantity,0); }
export function couponDiscount(items: ReadonlyArray<BagItem>, code: string): number { return code.toUpperCase() === 'VAASVA10' ? Math.round(subtotal(items)*0.1) : 0; }
export function changeQuantity(items: ReadonlyArray<BagItem>, index: number, quantity: number): ReadonlyArray<BagItem> { return items.map((item,i) => i === index ? {...item,quantity:Math.max(1,Math.min(10,quantity))} : item); }
