import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/account/orders')({
  component: Orders,
})

function Orders() {
  return (
    <div className="page-wrap p-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-[var(--sea-ink)]">My Orders</h1>
      
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        <div className="bg-gray-50 dark:bg-gray-800 p-4 grid grid-cols-4 font-semibold text-sm border-b border-gray-200 dark:border-gray-700">
          <div>Order ID</div>
          <div>Date</div>
          <div>Status</div>
          <div className="text-right">Total</div>
        </div>
        
        <div className="p-4 grid grid-cols-4 items-center text-sm border-b border-gray-200 dark:border-gray-700">
          <div className="font-medium text-[var(--sea-ink)]">UT-104923</div>
          <div className="text-gray-500">Oct 24, 2026</div>
          <div><span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">Delivered</span></div>
          <div className="text-right font-semibold">$99.98</div>
        </div>
        
        <div className="p-4 grid grid-cols-4 items-center text-sm">
          <div className="font-medium text-[var(--sea-ink)]">UT-105021</div>
          <div className="text-gray-500">Nov 02, 2026</div>
          <div><span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">Shipped</span></div>
          <div className="text-right font-semibold">$49.99</div>
        </div>
      </div>
    </div>
  )
}
