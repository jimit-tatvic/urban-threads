import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/checkout/shipping')({
  component: CheckoutShipping,
})

function CheckoutShipping() {
  const navigate = useNavigate()
  const [method, setMethod] = useState('standard')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (window.dataLayer) {
      window.dataLayer.push({ 
        event: 'checkout_step_2_shipping',
        shipping_method: method 
      })
    }
    navigate({ to: '/checkout/payment' })
  }

  return (
    <div className="max-w-2xl mx-auto p-4 py-12">
      <div className="flex items-center gap-4 text-sm font-semibold mb-8 text-gray-500">
        <Link to="/checkout/address" className="hover:underline">1. Address</Link>
        <span>&gt;</span>
        <span className="text-black dark:text-white">2. Shipping</span>
        <span>&gt;</span>
        <span>3. Payment</span>
      </div>

      <h1 className="text-3xl font-bold mb-6">Shipping Method</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className={`border p-4 rounded-lg flex justify-between items-center cursor-pointer transition ${method === 'standard' ? 'border-black bg-gray-50 dark:border-white dark:bg-gray-800' : 'border-gray-200 dark:border-gray-700'}`}>
          <div className="flex items-center gap-3">
            <input 
              type="radio" 
              name="shipping" 
              value="standard" 
              checked={method === 'standard'} 
              onChange={() => setMethod('standard')}
              className="w-5 h-5"
            />
            <div>
              <p className="font-semibold text-lg">Standard Shipping</p>
              <p className="text-sm text-gray-500">3-5 business days</p>
            </div>
          </div>
          <span className="font-bold">Free</span>
        </label>

        <label className={`border p-4 rounded-lg flex justify-between items-center cursor-pointer transition ${method === 'express' ? 'border-black bg-gray-50 dark:border-white dark:bg-gray-800' : 'border-gray-200 dark:border-gray-700'}`}>
          <div className="flex items-center gap-3">
            <input 
              type="radio" 
              name="shipping" 
              value="express" 
              checked={method === 'express'} 
              onChange={() => setMethod('express')}
              className="w-5 h-5"
            />
            <div>
              <p className="font-semibold text-lg">Express Shipping</p>
              <p className="text-sm text-gray-500">1-2 business days</p>
            </div>
          </div>
          <span className="font-bold">$15.00</span>
        </label>

        <button 
          id="checkout-next-payment"
          type="submit" 
          className="mt-6 bg-black text-white dark:bg-white dark:text-black font-bold py-4 rounded shadow-lg hover:opacity-80 transition"
        >
          Continue to Payment
        </button>
      </form>
    </div>
  )
}
