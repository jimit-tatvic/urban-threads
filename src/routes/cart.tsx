import { createFileRoute, Link, getRouteApi, useRouter } from '@tanstack/react-router'
import { updateCartItemFn } from '../server/db'

export const Route = createFileRoute('/cart')({
  component: Cart,
})

const routeApi = getRouteApi('__root__')

function Cart() {
  const { cart } = routeApi.useLoaderData()
  const router = useRouter()

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    await updateCartItemFn({ data: { productId, quantity } })
    router.invalidate()
  }

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault()
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'apply_coupon',
        coupon_code: 'TEST10'
      })
    }
    alert('Coupon applied!')
  }

  const subtotal = cart.reduce((acc: number, item: any) => acc + (item.product.price * item.quantity), 0)

  return (
    <div className="page-wrap p-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-[var(--amazon-orange)]">Your Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          {cart.length === 0 ? (
            <p className="text-lg text-[var(--sea-ink-soft)]">Your cart is currently empty.</p>
          ) : (
            cart.map((item: any) => (
              <div key={item.product.id} className="flex gap-6 border-b border-[var(--line)] py-6">
                <div className="w-24 h-32 bg-[var(--chip-bg)] rounded-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden border border-[var(--line)]">
                  <img src={item.product.image} alt={item.product.name} className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-lg text-[var(--sea-ink)]">
                      <Link to={`/products/$productId`} params={{ productId: item.product.id }} className="no-underline text-inherit hover:text-[var(--amazon-orange)]">
                        {item.product.name}
                      </Link>
                    </h3>
                    <p className="font-bold text-[var(--amazon-orange)]">${item.product.price.toFixed(2)}</p>
                  </div>
                  <p className="text-sm text-[var(--sea-ink-soft)] mb-4 capitalize">Category: {item.product.category}</p>
                  
                  <div className="flex justify-between items-center mt-auto">
                    <div className="flex items-center border border-[var(--line)] rounded bg-[var(--chip-bg)]">
                      <button onClick={() => handleUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))} className="px-3 py-1 hover:bg-[var(--line)]">-</button>
                      <span className="px-3 py-1 border-x border-[var(--line)] font-semibold">{item.quantity}</span>
                      <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)} className="px-3 py-1 hover:bg-[var(--line)]">+</button>
                    </div>
                    <button 
                      id="remove-item-btn"
                      className="text-sm font-semibold text-red-500 hover:underline"
                      onClick={() => handleUpdateQuantity(item.product.id, 0)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="w-full lg:w-80 bg-[var(--chip-bg)] border border-[var(--line)] rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6 text-[var(--sea-ink)]">Order Summary</h2>
          <div className="flex justify-between mb-4 text-sm">
            <span className="text-[var(--sea-ink-soft)]">Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-6 text-sm">
            <span className="text-[var(--sea-ink-soft)]">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="flex justify-between border-t border-[var(--line)] pt-4 mb-6">
            <span className="font-bold text-[var(--sea-ink)]">Total</span>
            <span className="font-bold text-lg text-[var(--amazon-orange)]">${subtotal.toFixed(2)}</span>
          </div>

          <form onSubmit={handleApplyCoupon} className="mb-6 flex gap-2">
            <input 
              type="text" 
              placeholder="Coupon Code" 
              className="flex-1 border border-[var(--line)] rounded px-3 py-2 text-sm bg-[var(--bg-base)]"
            />
            <button 
              id="apply-coupon-btn"
              type="submit" 
              className="bg-[var(--line)] hover:bg-gray-300 font-semibold px-4 py-2 rounded text-sm transition text-[var(--sea-ink)]"
            >
              Apply
            </button>
          </form>

          <Link 
            to="/checkout/address" 
            className={`block w-full text-center font-bold py-4 rounded-full shadow transition ${cart.length === 0 ? 'bg-[var(--line)] text-gray-500 pointer-events-none' : 'bg-[var(--amazon-orange)] text-white hover:opacity-90'}`}
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
