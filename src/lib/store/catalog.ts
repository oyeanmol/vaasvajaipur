const look1 = '/assets/images/products/vaasva-look-1.jpg';
const look2 = '/assets/images/products/vaasva-look-2.jpg';
const look3 = '/assets/images/products/vaasva-look-3.jpg';
const look4 = '/assets/images/products/vaasva-look-4.jpg';
const look5 = '/assets/images/products/vaasva-look-5.jpg';
const look6 = '/assets/images/products/vaasva-look-6.jpg';
const look7 = '/assets/images/products/vaasva-look-7.jpg';
const look8 = '/assets/images/products/vaasva-look-8.jpg';
const look9 = '/assets/images/products/vaasva-look-9.jpg';
const look10 = '/assets/images/products/vaasva-look-10.jpg';
const look11 = '/assets/images/products/vaasva-look-11.jpg';
const look12 = '/assets/images/products/vaasva-look-12.jpg';
const look13 = '/assets/images/products/vaasva-look-13.jpg';
const look14 = '/assets/images/products/vaasva-look-14.jpg';
const look15 = '/assets/images/products/vaasva-look-15.jpg';
const look16 = '/assets/images/products/vaasva-look-16.jpg';
const film1 = '/assets/videos/hero/vaasva-campaign-1.mp4';
const film2 = '/assets/videos/hero/vaasva-campaign-2.mp4';
const film3 = '/assets/videos/hero/vaasva-campaign-3.mp4';
const poster1 = '/assets/images/hero/vaasva-poster-1.jpg';
const poster2 = '/assets/images/hero/vaasva-poster-2.jpg';
const poster3 = '/assets/images/hero/vaasva-poster-3.jpg';
const editorial = '/assets/images/banners/vaasva-editorial.jpg';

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
 {id:'gulabi',name:'Gulabi Embroidered Saree',category:'Sarees',fabric:'Organza Silk',color:'Rose',price:6490,mrp:7990,images:[look1,look2],sizes:['Free size'],occasion:'Festive'},
 {id:'neelam',name:'Neelam Silk Saree',category:'Sarees',fabric:'Chanderi Silk',color:'Blue',price:5890,mrp:7490,images:[look3,look4],sizes:['Free size'],occasion:'Wedding'},
 {id:'kesariya',name:'Kesariya Zari Saree',category:'Sarees',fabric:'Silk Blend',color:'Gold',price:7290,mrp:8990,images:[look5,look6],sizes:['Free size'],occasion:'Festive'},
 {id:'aabha',name:'Aabha Embroidered Saree',category:'Sarees',fabric:'Organza Silk',color:'Rose',price:5490,mrp:6990,images:[look7,look8],sizes:['Free size'],occasion:'Wedding'},
 {id:'saanjh',name:'Saanjh Everyday Kurta',category:'Kurtas',fabric:'Cotton',color:'Rose',price:2490,mrp:3290,images:[look9,look10],sizes:['XS','S','M','L','XL'],occasion:'Everyday'},
 {id:'meher',name:'Meher Printed Co-ord Set',category:'Co-ords',fabric:'Cotton',color:'Blue',price:3890,mrp:4990,images:[look11,look12],sizes:['XS','S','M','L','XL'],occasion:'Casual'},
 {id:'noor',name:'Noor Silk Suit Set',category:'Sets',fabric:'Chanderi Silk',color:'Gold',price:8490,mrp:9990,images:[look13,look14],sizes:['S','M','L','XL'],occasion:'Wedding'},
 {id:'rang',name:'Rang Embroidered Dupatta',category:'Dupattas',fabric:'Organza Silk',color:'Green',price:1890,mrp:2490,images:[look15,look16],sizes:['Free size'],occasion:'Festive'},
];
export const categories = ['Sarees','Kurtas','Co-ords','Sets','Dupattas','Accessories'];
export const campaigns = [
 {video:film1,poster:poster1,label:'THE CELEBRATION EDIT',title:'The Jaipur Collection',subtitle:'Rooted in tradition. Made for your moments.',category:'Sarees'},
 {video:film2,poster:poster2,label:'A NEW KIND OF EVERYDAY',title:'The Everyday Edit',subtitle:'Beautifully effortless. Unmistakably you.',category:'Kurtas'},
 {video:film3,poster:poster3,label:'FOR MOMENTS THAT MATTER',title:'The Festive Collection',subtitle:'A celebration of colour, craft and connection.',category:'Sets'},
];
export const editorialImage = editorial;
export function money(value: number): string { return `₹${value.toLocaleString('en-IN')}`; }
export function getProduct(id: string): Product | undefined { return products.find((product) => product.id === id); }
export function discount(product: Product): number { return Math.round((1-product.price/product.mrp)*100); }
export type PageHeadMeta =
 | { readonly title: string }
 | { readonly name: string; readonly content: string }
 | { readonly property: string; readonly content: string };

export interface PageHead {
 readonly meta: ReadonlyArray<PageHeadMeta>;
}

export function pageHead(title: string, description: string): PageHead {
 return {meta:[{title:`${title} | VAASVA Jaipur`},{name:'description',content:description},{property:'og:title',content:`${title} | VAASVA Jaipur`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
