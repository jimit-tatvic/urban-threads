import { useState } from 'react'

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  if (!isVisible) return null

  if (showModal) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
        <div className="bg-[var(--chip-bg)] border border-[var(--line)] rounded-xl p-6 w-[90%] max-w-md shadow-2xl relative">
          <button 
            onClick={() => setShowModal(false)}
            className="absolute top-4 right-4 text-[var(--sea-ink)] hover:opacity-70 font-bold text-xl"
            aria-label="Close"
          >
            &times;
          </button>
          <h2 className="text-xl font-bold text-[var(--sea-ink)] mb-4">Customize Preferences</h2>
          <div className="flex flex-col gap-4 mb-6">
            <label className="flex items-center gap-3">
              <input type="checkbox" checked disabled className="w-5 h-5 accent-[var(--amazon-orange)]" />
              <span className="text-[var(--sea-ink)]">Essential Cookies (Required)</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="w-5 h-5 accent-[var(--amazon-orange)]" />
              <span className="text-[var(--sea-ink)]">Analytics Cookies</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="w-5 h-5 accent-[var(--amazon-orange)]" />
              <span className="text-[var(--sea-ink)]">Marketing Cookies</span>
            </label>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsVisible(false)}
              className="w-full bg-[var(--line)] text-[var(--sea-ink)] font-bold py-3 rounded-full hover:bg-gray-400"
            >
              Cancel
            </button>
            <button 
              onClick={() => setIsVisible(false)}
              className="w-full bg-[var(--amazon-orange)] text-white font-bold py-3 rounded-full hover:opacity-90"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[var(--header-bg)] text-white p-4 z-[9998] shadow-lg border-t border-[var(--amazon-orange)]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 relative pr-8">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:opacity-70 font-bold text-xl sm:top-auto sm:translate-y-0 sm:self-center"
          aria-label="Close"
        >
          &times;
        </button>
        <p className="text-sm m-0">We use cookies to improve your experience. Please accept or customize.</p>
        <div className="flex gap-2">
          <button 
            id="cookie-accept" 
            onClick={() => setIsVisible(false)} 
            className="bg-[var(--amazon-orange)] hover:opacity-90 text-white px-4 py-2 rounded text-sm font-bold transition"
          >
            Accept All
          </button>
          <button 
            id="cookie-reject" 
            onClick={() => setIsVisible(false)} 
            className="bg-[var(--line)] hover:bg-gray-400 text-[var(--sea-ink)] px-4 py-2 rounded text-sm font-bold transition"
          >
            Reject
          </button>
          <button 
            id="cookie-customize" 
            onClick={() => setShowModal(true)} 
            className="border border-white hover:bg-white hover:text-[var(--header-bg)] text-white px-4 py-2 rounded text-sm font-bold transition"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  )
}
