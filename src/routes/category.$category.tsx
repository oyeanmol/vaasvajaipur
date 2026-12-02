import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/store/catalog-page';
import { pageHead } from '@/lib/store/catalog';
export const Route=createFileRoute('/category/$category')({head:({params})=>pageHead(params.category,`Explore the ${params.category} collection at VAASVA Jaipur.`),component:Category});
function Category(){const {category}=Route.useParams();return <CatalogPage key={category} category={category}/>;}
