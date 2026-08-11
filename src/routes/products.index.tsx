import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { getProductsFn } from '../server/db'

type ProductSearch = {
  category?: string
  sort?: string
  q?: string
}

export const Route = createFileRoute('/products/')({
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    return {
      category: search.category as string | undefined,
      sort: search.sort as string | undefined,
      q: search.q as string | undefined,
    }
  },
  loaderDeps: ({ search: { category, sort, q } }) => ({ category, sort, q }),
  loader: async ({ deps }) => {
    return getProductsFn({ data: deps })
  },
  component: ProductsPage,
})

function ProductsPage() {
  const search = Route.useSearch()
  const products = Route.useLoaderData()
  const navigate = useNavigate({ from: Route.fullPath })

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target
    navigate({
      search: (prev) => ({
        ...prev,
        [name]: value || undefined,
      }),
    })
    
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'filter_applied',
        filter_type: name,
        filter_value: value,
      });
    }
  }

  return (
    <div className="page-wrap p-4">
      <h1 className="text-3xl font-bold text-[var(--amazon-orange)] mb-8">Shop Collection</h1>
      
      <div className="flex flex-col sm:flex-row justify-between mb-8 gap-4 bg-[var(--chip-bg)] p-4 rounded-lg border border-[var(--line)]">
        <div className="flex items-center gap-2">
          <label htmlFor="category" className="font-semibold text-sm">Category:</label>
          <select 
            id="category" 
            name="category" 
            value={search.category || ''} 
            onChange={handleFilterChange}
            className="border border-[var(--line)] rounded p-2 text-sm bg-[var(--bg-base)]"
          >
            <option value="">All Categories</option>
            <option value="tops">Tops</option>
            <option value="bottoms">Bottoms</option>
            <option value="shoes">Footwear</option>
            <option value="accessories">Accessories</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="font-semibold text-sm">Sort By:</label>
          <select 
            id="sort" 
            name="sort" 
            value={search.sort || ''} 
            onChange={handleFilterChange}
            className="border border-[var(--line)] rounded p-2 text-sm bg-[var(--bg-base)]"
          >
            <option value="">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-lg mt-8 text-[var(--sea-ink-soft)]">No products found for this filter.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative border border-[var(--line)] rounded-xl p-4 hover:shadow-lg transition">
              <div className="aspect-[3/4] bg-[var(--chip-bg)] rounded-xl overflow-hidden mb-4 relative">
                <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-semibold text-lg text-[var(--sea-ink)] group-hover:text-[var(--amazon-orange)] cursor-pointer">
                  <Link to={`/products/$productId`} params={{ productId: product.id }} className="no-underline text-inherit">
                    {product.name}
                  </Link>
                </h3>
                <p className="text-[var(--sea-ink-soft)] text-sm mb-2 capitalize">{product.category}</p>
                <p className="font-bold text-xl">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

