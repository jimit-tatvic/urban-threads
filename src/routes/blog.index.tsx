import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/')({
  component: BlogList,
})

function BlogList() {
  return (
    <div className="page-wrap p-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-[var(--sea-ink)] text-center">Urban Threads Journal</h1>
      <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">Stories, interviews, and styling tips from the heart of the city.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => (
          <Link to={`/blog/$postId`} params={{ postId: i.toString() }} key={i} className="group block">
            <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-800 rounded-lg mb-4 flex items-center justify-center text-gray-500 font-bold">
              Post Image {i}
            </div>
            <p className="text-sm text-[var(--sea-ink-soft)] font-medium mb-2">Fashion • Oct {20 + i}, 2026</p>
            <h2 className="text-2xl font-bold mb-2 group-hover:underline text-[var(--sea-ink)]">The Essential Wardrobe for City Living {i}</h2>
            <p className="text-gray-600 dark:text-gray-400">Discover the key pieces you need to navigate the concrete jungle in style...</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
