import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/payment')({
  component: CheckoutPayment,
})

function CheckoutPayment() {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (window.dataLayer) {
      window.dataLayer.push({ 
        event: 'checkout_step_3_payment'
      })
    }
    navigate({ to: '/checkout/confirmation' })
  }

  return (
    <div className="max-w-2xl mx-auto p-4 py-12">
      <div className="flex items-center gap-4 text-sm font-semibold mb-8 text-gray-500">
        <Link to="/checkout/address" className="hover:underline">1. Address</Link>
        <span>&gt;</span>
        <Link to="/checkout/shipping" className="hover:underline">2. Shipping</Link>
        <span>&gt;</span>
        <span className="text-black dark:text-white">3. Payment</span>
      </div>

      <h1 className="text-3xl font-bold mb-6">Payment</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="border border-gray-200 dark:border-gray-700 p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
          <h2 className="text-xl font-semibold mb-4">Credit Card</h2>
          
          <div className="flex flex-col gap-4">
            <input type="text" placeholder="Card Number" required className="border p-3 rounded w-full dark:bg-gray-700 dark:border-gray-600" />
            <input type="text" placeholder="Name on Card" required className="border p-3 rounded w-full dark:bg-gray-700 dark:border-gray-600" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="MM/YY" required className="border p-3 rounded dark:bg-gray-700 dark:border-gray-600" />
              <input type="text" placeholder="CVC" required className="border p-3 rounded dark:bg-gray-700 dark:border-gray-600" />
            </div>
          </div>
        </div>

        <button 
          id="checkout-place-order"
          type="submit" 
          className="mt-6 bg-black text-white dark:bg-white dark:text-black font-bold py-4 rounded shadow-lg hover:opacity-80 transition text-lg"
        >
          Place Order
        </button>
      </form>
    </div>
  )
}
