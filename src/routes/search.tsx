import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { CatalogPage } from '@/components/store/catalog-page';
import { pageHead } from '@/lib/store/catalog';
export const Route=createFileRoute('/search')({validateSearch:z.object({q:z.string().optional().default('')}),head:()=>pageHead('Search','Find your next favourite saree, kurta or suit set at VAASVA Jaipur.'),component:SearchPage});
function SearchPage(){const {q}=Route.useSearch();return <CatalogPage key={q} query={q}/>;}
