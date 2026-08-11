import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getProductsFn } from '../server/db'

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      q: search.q as string | undefined,
    }
  },
  loaderDeps: ({ search: { q } }) => ({ q }),
  loader: async ({ deps }) => {
    if (!deps.q) return []
    return getProductsFn({ data: { q: deps.q } })
  },
  component: SearchPage,
})

function SearchPage() {
  const search = Route.useSearch()
  const results = Route.useLoaderData()
  const navigate = useNavigate({ from: Route.fullPath })
  const [query, setQuery] = useState(search.q || '')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    navigate({
      search: { q: query || undefined },
    })
    
    if (window.dataLayer && query) {
      window.dataLayer.push({
        event: 'search',
        search_term: query
      })
    }
  }

  return (
    <div className="page-wrap p-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center text-[var(--sea-ink)]">Search</h1>
      
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2 mb-12">
        <input 
          type="text" 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          placeholder="Search for products, categories..." 
          className="flex-1 border border-[var(--line)] rounded-full px-6 py-3 bg-[var(--bg-base)] text-[var(--sea-ink)] focus:outline-none focus:border-[var(--amazon-orange)] focus:ring-1 focus:ring-[var(--amazon-orange)]"
        />
        <button 
          id="search-submit-btn"
          type="submit" 
          className="bg-[var(--amazon-orange)] text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition"
        >
          Search
        </button>
      </form>

      {search.q && (
        <div>
          <h2 className="text-xl font-semibold mb-6">Results for "{search.q}" ({results.length})</h2>
          
          {results.length === 0 ? (
            <p className="text-center text-[var(--sea-ink-soft)] text-lg">No products found matching your search.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {results.map((product) => (
                <div key={product.id} className="group relative border border-[var(--line)] rounded-xl p-4 hover:shadow-lg transition">
                  <div className="aspect-[3/4] bg-[var(--chip-bg)] rounded-xl overflow-hidden mb-4 relative">
                    <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg text-[var(--sea-ink)] group-hover:text-[var(--amazon-orange)] cursor-pointer">
                        <Link to={`/products/$productId`} params={{ productId: product.id }} className="no-underline text-inherit">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-[var(--sea-ink-soft)] text-sm mb-2 capitalize">{product.category}</p>
                    </div>
                    <p className="font-bold text-[var(--sea-ink)]">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
