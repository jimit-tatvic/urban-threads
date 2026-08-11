import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { getProductByIdFn, addToCartFn } from '../server/db'

export const Route = createFileRoute('/products/$productId')({
  loader: async ({ params: { productId } }) => {
    const product = await getProductByIdFn({ data: productId })
    if (!product) throw new Error('Product not found')
    return product
  },
  component: ProductDetail,
})

function ProductDetail() {
  const product = Route.useLoaderData()
  const router = useRouter()
  const [size, setSize] = useState('')

  const handleAddToCart = async () => {
    await addToCartFn({ data: { productId: product.id, quantity: 1 } })
    router.invalidate()

    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'add_to_cart',
        ecommerce: {
          items: [{ item_id: product.id, item_name: product.name, price: product.price, item_category: product.category }]
        }
      });
    }
    alert('Added to cart!');
  }

  const handleAddToWishlist = () => {
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'add_to_wishlist',
        ecommerce: {
          items: [{ item_id: product.id, item_name: product.name }]
        }
      });
    }
    alert('Added to wishlist!');
  }

  return (
    <div className="page-wrap p-4 py-8">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <div className="aspect-[3/4] bg-[var(--chip-bg)] rounded-2xl overflow-hidden mb-4 relative border border-[var(--line)]">
             <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <h1 className="text-4xl font-bold text-[var(--sea-ink)] mb-2">{product.name}</h1>
          <p className="text-2xl font-semibold mb-6 text-[var(--amazon-orange)]">${product.price.toFixed(2)}</p>

          <p className="text-[var(--sea-ink-soft)] mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <label className="font-semibold text-[var(--sea-ink)]">Size</label>
              <a href="#" className="text-sm underline text-[var(--amazon-link)] hover:text-black dark:hover:text-white">Size Guide</a>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {['S', 'M', 'L', 'XL'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`py-3 border rounded-lg text-sm font-semibold transition ${
                    size === s 
                      ? 'border-[var(--amazon-orange)] bg-[var(--amazon-orange)] text-white' 
                      : 'border-[var(--line)] hover:border-[var(--amazon-orange)]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto border-t border-[var(--line)] pt-8">
            <button
              id="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!size}
              className="flex-1 bg-[var(--amazon-orange)] text-white font-bold py-4 rounded-full shadow-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            <button
              id="add-to-wishlist-btn"
              onClick={handleAddToWishlist}
              className="px-6 py-4 border-2 border-[var(--line)] rounded-full font-bold hover:border-[var(--sea-ink)] transition flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
