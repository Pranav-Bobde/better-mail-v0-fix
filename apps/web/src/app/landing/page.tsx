'use client'

import Link from 'next/link'

export default function LandingShowcase() {
  const designs = [
    {
      name: 'Design 1: Minimalist',
      description: 'Clean, professional, and straightforward. Classic light design with blue accents. Perfect for a traditional professional audience.',
      path: '/landing/design-1',
      colors: 'White & Blue',
      vibe: 'Professional & Minimal'
    },
    {
      name: 'Design 2: Dark Modern',
      description: 'Sleek dark mode with purple and pink gradients. Features modern blur effects and bold typography. Great for tech-forward users.',
      path: '/landing/design-2',
      colors: 'Dark Purple & Pink',
      vibe: 'Modern & Bold'
    },
    {
      name: 'Design 3: Gradient Vibrant',
      description: 'Deep purple-to-blue gradient with cyan accents. Energetic and dynamic with statistics section and pricing included.',
      path: '/landing/design-3',
      colors: 'Purple & Cyan',
      vibe: 'Energetic & Tech'
    },
    {
      name: 'Design 4: Playful Colorful',
      description: 'Bright, warm, and fun with orange, pink, and yellow. Uses emoji and playful language. Perfect for a friendly, approachable brand.',
      path: '/landing/design-4',
      colors: 'Orange & Pink',
      vibe: 'Fun & Approachable'
    },
    {
      name: 'Design 5: Premium Elegant',
      description: 'Sophisticated minimalist design with black and white. Extensive copy, professional layout, ideal for enterprise positioning.',
      path: '/landing/design-5',
      colors: 'Black & White',
      vibe: 'Premium & Elegant'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold mb-6">Landing Page Designs</h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Choose from 5 unique landing page designs for your email app. Each one has a distinct aesthetic and positioning.
          </p>
          <Link 
            href="/" 
            className="text-blue-400 hover:text-blue-300 transition inline-flex items-center gap-2"
          >
            ← Back to App
          </Link>
        </div>

        {/* Design Grid */}
        <div className="grid gap-8">
          {designs.map((design, idx) => (
            <div 
              key={design.path}
              className="border border-gray-700 rounded-lg overflow-hidden hover:border-gray-500 transition group"
            >
              {/* Design Card */}
              <div className="bg-gray-800/50 p-8">
                <div className="flex md:flex-row flex-col gap-8">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{design.name}</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                          {design.description}
                        </p>
                      </div>
                      <span className="text-3xl font-bold text-gray-600 ml-4">{idx + 1}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="bg-gray-700/50 rounded-lg px-4 py-2">
                        <p className="text-sm text-gray-400">Colors</p>
                        <p className="text-white font-semibold">{design.colors}</p>
                      </div>
                      <div className="bg-gray-700/50 rounded-lg px-4 py-2">
                        <p className="text-sm text-gray-400">Vibe</p>
                        <p className="text-white font-semibold">{design.vibe}</p>
                      </div>
                    </div>

                    <Link
                      href={design.path}
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
                    >
                      View Design →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-20 bg-gray-800/50 border border-gray-700 rounded-lg p-8">
          <h3 className="text-xl font-bold mb-4">How to Use These Designs</h3>
          <ul className="space-y-3 text-gray-400">
            <li>✓ Click on any design above to preview the full landing page</li>
            <li>✓ Each design includes header, hero, features, pricing/testimonials, CTA, and footer</li>
            <li>✓ All designs are fully responsive and built with Tailwind CSS</li>
            <li>✓ Choose your favorite and let me customize it further based on your needs</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Once you choose a design, I can help you:</p>
          <p className="mt-2">
            Customize colors • Adjust content • Add sections • Integrate forms • Deploy to production
          </p>
        </div>
      </div>
    </div>
  )
}
