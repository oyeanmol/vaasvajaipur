import look1 from '@/assets/product-1.asset.json';
import look2 from '@/assets/product-2.asset.json';
import look3 from '@/assets/product-3.asset.json';
import look4 from '@/assets/product-4.asset.json';
import look5 from '@/assets/product-5.asset.json';
import look6 from '@/assets/product-6.asset.json';
import look7 from '@/assets/product-7.asset.json';
import look8 from '@/assets/product-8.asset.json';
import look9 from '@/assets/product-9.asset.json';
import look10 from '@/assets/product-10.asset.json';
import look11 from '@/assets/product-11.asset.json';
import look12 from '@/assets/product-12.asset.json';
import look13 from '@/assets/product-13.asset.json';
import look14 from '@/assets/product-14.asset.json';
import look15 from '@/assets/product-15.asset.json';
import look16 from '@/assets/product-16.asset.json';
import film1 from '@/assets/film-1.asset.json';
import film2 from '@/assets/film-2.asset.json';
import film3 from '@/assets/film-3.asset.json';
import poster1 from '@/assets/poster-1.asset.json';
import poster2 from '@/assets/poster-2.asset.json';
import poster3 from '@/assets/poster-3.asset.json';
import editorial from '@/assets/editorial.asset.json';

export interface Product {
 readonly id: string;
 readonly name: string;
 readonly category: string;
 readonly fabric: string;
 readonly color: string;
 readonly price: number;
 readonly mrp: number;
 readonly images: ReadonlyArray<string>;
 readonly sizes: ReadonlyArray<string>;
 readonly occasion: string;
}
export const products: ReadonlyArray<Product> = [
 {id:'gulabi',name:'Gulabi Embroidered Saree',category:'Sarees',fabric:'Organza Silk',color:'Rose',price:6490,mrp:7990,images:[look1.url,look2.url],sizes:['Free size'],occasion:'Festive'},
 {id:'neelam',name:'Neelam Silk Saree',category:'Sarees',fabric:'Chanderi Silk',color:'Blue',price:5890,mrp:7490,images:[look3.url,look4.url],sizes:['Free size'],occasion:'Wedding'},
 {id:'kesariya',name:'Kesariya Zari Saree',category:'Sarees',fabric:'Silk Blend',color:'Gold',price:7290,mrp:8990,images:[look5.url,look6.url],sizes:['Free size'],occasion:'Festive'},
 {id:'aabha',name:'Aabha Embroidered Saree',category:'Sarees',fabric:'Organza Silk',color:'Rose',price:5490,mrp:6990,images:[look7.url,look8.url],sizes:['Free size'],occasion:'Wedding'},
 {id:'saanjh',name:'Saanjh Everyday Kurta',category:'Kurtas',fabric:'Cotton',color:'Rose',price:2490,mrp:3290,images:[look9.url,look10.url],sizes:['XS','S','M','L','XL'],occasion:'Everyday'},
 {id:'meher',name:'Meher Printed Co-ord Set',category:'Co-ords',fabric:'Cotton',color:'Blue',price:3890,mrp:4990,images:[look11.url,look12.url],sizes:['XS','S','M','L','XL'],occasion:'Casual'},
 {id:'noor',name:'Noor Silk Suit Set',category:'Sets',fabric:'Chanderi Silk',color:'Gold',price:8490,mrp:9990,images:[look13.url,look14.url],sizes:['S','M','L','XL'],occasion:'Wedding'},
 {id:'rang',name:'Rang Embroidered Dupatta',category:'Dupattas',fabric:'Organza Silk',color:'Green',price:1890,mrp:2490,images:[look15.url,look16.url],sizes:['Free size'],occasion:'Festive'},
];
export const categories = ['Sarees','Kurtas','Co-ords','Sets','Dupattas','Accessories'];
export const campaigns = [
 {video:film1.url,poster:poster1.url,label:'THE CELEBRATION EDIT',title:'The Jaipur Collection',subtitle:'Rooted in tradition. Made for your moments.',category:'Sarees'},
 {video:film2.url,poster:poster2.url,label:'A NEW KIND OF EVERYDAY',title:'The Everyday Edit',subtitle:'Beautifully effortless. Unmistakably you.',category:'Kurtas'},
 {video:film3.url,poster:poster3.url,label:'FOR MOMENTS THAT MATTER',title:'The Festive Collection',subtitle:'A celebration of colour, craft and connection.',category:'Sets'},
];
export const editorialImage = editorial.url;
export function money(value: number): string { return `₹${value.toLocaleString('en-IN')}`; }
export function getProduct(id: string): Product | undefined { return products.find((product) => product.id === id); }
export function discount(product: Product): number { return Math.round((1-product.price/product.mrp)*100); }
export function pageHead(title: string, description: string): {meta: ReadonlyArray<{title: string} | {name: string;content: string} | {property:string;content:string}>} {
 return {meta:[{title:`${title} | VAASVA Jaipur`},{name:'description',content:description},{property:'og:title',content:`${title} | VAASVA Jaipur`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
