import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/address')({
  component: CheckoutAddress,
})

function CheckoutAddress() {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (window.dataLayer) {
      window.dataLayer.push({ event: 'checkout_step_1_address' })
    }
    navigate({ to: '/checkout/shipping' })
  }

  return (
    <div className="max-w-2xl mx-auto p-4 py-12">
      <div className="flex items-center gap-4 text-sm font-semibold mb-8 text-gray-500">
        <span className="text-black dark:text-white">1. Address</span>
        <span>&gt;</span>
        <span>2. Shipping</span>
        <span>&gt;</span>
        <span>3. Payment</span>
      </div>

      <h1 className="text-3xl font-bold mb-6">Shipping Address</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="First Name" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
          <input type="text" placeholder="Last Name" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
        </div>
        <input type="text" placeholder="Address Line 1" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
        <input type="text" placeholder="Apartment, suite, etc. (optional)" className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
        <div className="grid grid-cols-3 gap-4">
          <input type="text" placeholder="City" required className="border p-3 rounded col-span-1 dark:bg-gray-800 dark:border-gray-700" />
          <input type="text" placeholder="State" required className="border p-3 rounded col-span-1 dark:bg-gray-800 dark:border-gray-700" />
          <input type="text" placeholder="ZIP Code" required className="border p-3 rounded col-span-1 dark:bg-gray-800 dark:border-gray-700" />
        </div>
        
        <button 
          id="checkout-next-shipping"
          type="submit" 
          className="mt-6 bg-black text-white dark:bg-white dark:text-black font-bold py-4 rounded shadow-lg hover:opacity-80 transition"
        >
          Continue to Shipping
        </button>
      </form>
    </div>
  )
}
