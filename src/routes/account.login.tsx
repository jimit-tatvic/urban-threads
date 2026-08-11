import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/account/login')({
  component: Login,
})

function Login() {
  return (
    <div className="max-w-md mx-auto p-4 py-20">
      <h1 className="text-3xl font-bold mb-6 text-center text-[var(--sea-ink)]">Welcome Back</h1>
      
      <form className="flex flex-col gap-4 mb-6">
        <input type="email" placeholder="Email" required className="border p-3 rounded w-full dark:bg-gray-800 dark:border-gray-700" />
        <input type="password" placeholder="Password" required className="border p-3 rounded w-full dark:bg-gray-800 dark:border-gray-700" />
        <button type="submit" className="bg-black text-white dark:bg-white dark:text-black font-bold py-3 rounded hover:opacity-80 transition mt-2">
          Sign In
        </button>
      </form>

      <p className="text-center text-gray-500">
        Don't have an account? <Link to="/account/signup" className="text-black dark:text-white font-semibold hover:underline">Sign up</Link>
      </p>
    </div>
  )
}
