export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-[var(--line)] px-4 pb-14 pt-10 text-[var(--sea-ink-soft)] bg-gray-50 dark:bg-gray-900">
      <div className="page-wrap flex flex-col items-center justify-between gap-8 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-bold text-[var(--sea-ink)]">Urban Threads</h3>
          <p className="m-0 text-sm">
            &copy; {year} Urban Threads. All rights reserved.
          </p>
        </div>
        
        <div className="flex flex-col gap-4 max-w-xs">
          <h4 className="font-semibold text-sm text-[var(--sea-ink)]">Subscribe to our newsletter</h4>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email address" 
              className="px-3 py-2 border border-gray-300 rounded text-sm w-full dark:bg-gray-800 dark:border-gray-700"
              required 
            />
            <button 
              id="newsletter-submit" 
              type="submit" 
              className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded text-sm font-medium whitespace-nowrap hover:opacity-80 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </footer>
  )
}
