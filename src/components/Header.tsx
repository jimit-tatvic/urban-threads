import { Link, getRouteApi } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'

const routeApi = getRouteApi('__root__')

export default function Header() {
  const { cart } = routeApi.useLoaderData()
  const cartCount = cart.reduce((acc: number, item: any) => acc + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 sm:py-4">
        <h2 className="m-0 flex-shrink-0 text-xl font-bold tracking-tight">
          <Link to="/" className="text-[var(--sea-ink)] no-underline">
            Urban Threads
          </Link>
        </h2>

        <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 pb-2 text-sm font-semibold sm:w-auto sm:flex-nowrap sm:pb-0">
          <Link to="/" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Home
          </Link>
          <Link to="/products" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Shop
          </Link>
          <Link to="/blog" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Blog
          </Link>
          <Link to="/support" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Support
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Link to="/search" search={{ q: undefined }} className="text-sm font-medium hover:underline">
            Search
          </Link>
          <Link to="/account/login" className="text-sm font-medium hover:underline">
            Login
          </Link>
          <button 
            id="logout-btn" 
            onClick={() => {
              if (window.dataLayer) window.dataLayer.push({ event: 'logout' });
              alert('Logged out');
            }}
            className="text-sm font-medium hover:underline"
          >
            Logout
          </button>
          <Link to="/account/orders" className="text-sm font-medium hover:underline text-[var(--amazon-link)]">
            Orders
          </Link>
          <Link to="/cart" className="text-sm font-bold text-[var(--amazon-orange)] hover:underline">
            Cart ({cartCount})
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
