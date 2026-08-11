import { createFileRoute, Link } from '@tanstack/react-router'
import { getProductsFn } from '../server/db'

export const Route = createFileRoute('/')({
  loader: async () => {
    const products = await getProductsFn({})
    return products.slice(0, 4) // Show top 4 products
  },
  component: Home,
})

function Home() {
  const trendingProducts = Route.useLoaderData()

  return (
    <div className="page-wrap p-4">
      <section className="text-center py-20 bg-[var(--chip-bg)] border border-[var(--line)] rounded-xl mb-12 shadow-sm">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-[var(--sea-ink)]">
          Welcome to Urban Threads
        </h1>
        <p className="text-lg md:text-xl text-[var(--sea-ink-soft)] mb-8 max-w-2xl mx-auto">
          Discover our latest collection of premium, sustainable fashion designed for the modern urbanite.
        </p>
        <Link 
          to="/products" 
          className="inline-block bg-[var(--amazon-orange)] text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition shadow-md"
        >
          Shop the Collection
        </Link>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[var(--sea-ink)]">Trending Now</h2>
          <Link to="/products" className="text-sm font-semibold hover:underline text-[var(--amazon-link)]">View All &rarr;</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <div key={product.id} className="group relative border border-[var(--line)] rounded-xl p-4 hover:shadow-lg transition bg-[var(--chip-bg)]">
              <div className="aspect-[3/4] bg-[var(--bg-base)] rounded-xl overflow-hidden mb-4 relative border border-[var(--line)]">
                <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-semibold text-lg text-[var(--sea-ink)] group-hover:text-[var(--amazon-orange)] cursor-pointer">
                  <Link to={`/products/$productId`} params={{ productId: product.id }} className="no-underline text-inherit">
                    {product.name}
                  </Link>
                </h3>
                <p className="text-[var(--sea-ink-soft)] text-sm mb-2 capitalize">{product.category}</p>
                <p className="font-bold text-xl text-[var(--amazon-orange)]">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
