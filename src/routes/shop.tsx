import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/store/catalog-page';
import { pageHead } from '@/lib/store/catalog';
export const Route=createFileRoute('/shop')({head:()=>pageHead('Shop the collection','Discover considered Indian ethnic fashion, sarees, kurtas and festive pieces by VAASVA Jaipur.'),component:CatalogPage});
