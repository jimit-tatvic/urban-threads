import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/support')({
  component: Support,
})

function Support() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (window.dataLayer) {
      window.dataLayer.push({ event: 'support_form_submitted' })
    }
    alert('Message sent! We will get back to you soon.')
  }

  return (
    <div className="max-w-2xl mx-auto p-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-[var(--sea-ink)] text-center">Contact Us</h1>
      <p className="text-center text-gray-500 mb-12">Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-semibold text-sm">Name</label>
            <input id="name" type="text" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-semibold text-sm">Email</label>
            <input id="email" type="email" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="font-semibold text-sm">Subject</label>
          <input id="subject" type="text" required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700" />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="font-semibold text-sm">Message</label>
          <textarea id="message" rows={5} required className="border p-3 rounded dark:bg-gray-800 dark:border-gray-700"></textarea>
        </div>

        <button 
          id="support-submit-btn"
          type="submit" 
          className="bg-black text-white dark:bg-white dark:text-black font-bold py-4 rounded shadow-lg hover:opacity-80 transition mt-2"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}
