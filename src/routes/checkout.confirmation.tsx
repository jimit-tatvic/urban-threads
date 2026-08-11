import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/checkout/confirmation')({
  component: CheckoutConfirmation,
})

function CheckoutConfirmation() {
  const orderId = `UT-${Math.floor(Math.random() * 1000000)}`

  useEffect(() => {
    if (window.dataLayer) {
      window.dataLayer.push({ 
        event: 'purchase',
        ecommerce: {
          transaction_id: orderId,
          value: 49.99,
          currency: 'USD',
          items: [{ item_id: '1', item_name: 'Product 1', price: 49.99 }]
        }
      })
    }
  }, [])

  return (
    <div className="max-w-2xl mx-auto p-4 py-20 text-center">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      
      <h1 className="text-4xl font-bold mb-4 text-[var(--sea-ink)]">Thank You!</h1>
      <p className="text-xl mb-2">Your order has been placed successfully.</p>
      <p className="text-gray-500 mb-8">Order ID: <span className="font-bold text-black dark:text-white">{orderId}</span></p>

      <Link 
        to="/" 
        className="inline-block bg-black text-white dark:bg-white dark:text-black font-semibold px-8 py-3 rounded-full hover:opacity-80 transition"
      >
        Return to Home
      </Link>
    </div>
  )
}
