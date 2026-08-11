import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/blog/$postId')({
  component: BlogPost,
})

function BlogPost() {
  const { postId } = Route.useParams()

  return (
    <div className="max-w-3xl mx-auto p-4 py-12">
      <div className="text-center mb-12">
        <p className="text-sm text-[var(--sea-ink-soft)] font-medium mb-4 uppercase tracking-widest">Fashion</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[var(--sea-ink)]">The Essential Wardrobe for City Living {postId}</h1>
        <p className="text-gray-500">By Urban Team • Oct 24, 2026</p>
      </div>
      
      <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-800 rounded-2xl mb-12 flex items-center justify-center text-gray-500 font-bold text-2xl">
        Hero Image {postId}
      </div>

      <div className="prose dark:prose-invert max-w-none text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
        <p className="mb-6">
          Navigating the concrete jungle requires a wardrobe that is as versatile as it is stylish. This season, we're focusing on pieces that effortlessly transition from morning commutes to evening events.
        </p>
        <p className="mb-6">
          The foundation of any great urban wardrobe starts with the basics: a perfectly tailored jacket, comfortable yet chic footwear, and tops that can be layered.
        </p>
        <h2 className="text-2xl font-bold mt-10 mb-4 text-[var(--sea-ink)]">Layering is Key</h2>
        <p className="mb-6">
          Weather in the city can be unpredictable. Start with a lightweight, breathable base layer, and add a mid-layer like our Urban Essential Hoodie for insulation. Finally, top it off with a water-resistant shell.
        </p>
      </div>
    </div>
  )
}
