'use client'

import { ArrowRight, Mail, Smile, Rocket, Palette } from 'lucide-react'
import Link from 'next/link'

export default function Design4() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 text-gray-900">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/70 backdrop-blur-md border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">✉️ MailFlow</div>
          <div className="flex gap-8 items-center">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">Pricing</a>
            <Link href="/" className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-2 rounded-full hover:from-orange-600 hover:to-pink-600 transition">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-orange-200 text-orange-800 px-4 py-2 rounded-full font-semibold mb-6">
            🎉 Email just got fun!
          </div>
          <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-orange-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Make Email<br />Awesome Again
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Stop hating your inbox. MailFlow makes email enjoyable, productive, and dare we say... fun!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/" className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full hover:from-orange-600 hover:to-pink-600 transition flex items-center gap-2 font-bold text-lg">
              Join Now <ArrowRight size={24} />
            </Link>
            <button className="border-2 border-orange-400 px-8 py-4 rounded-full hover:bg-orange-100 transition font-bold">
              See It In Action
            </button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <div className="bg-gradient-to-br from-orange-200 to-pink-200 rounded-3xl h-96 flex items-center justify-center border-4 border-white shadow-lg">
          <div className="text-center">
            <Smile size={120} className="text-orange-600 mb-4 mx-auto" />
            <p className="text-orange-800 font-bold">Your happy inbox awaits!</p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            Why You&apos;ll Love It
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition border-2 border-orange-200">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3 text-orange-600">Blazing Fast</h3>
              <p className="text-gray-600">Load emails in milliseconds. Your time is precious, don&apos;t waste it waiting.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition border-2 border-pink-200">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold mb-3 text-pink-600">Beautifully Designed</h3>
              <p className="text-gray-600">An interface so good looking, you&apos;ll actually want to open your inbox.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition border-2 border-orange-200">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3 text-orange-600">Customizable</h3>
              <p className="text-gray-600">Make it yours. Themes, layouts, colors - express your style.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition border-2 border-pink-200">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-3 text-pink-600">Rock Solid Security</h3>
              <p className="text-gray-600">Military-grade encryption keeps your emails private and protected.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16">Loved by Thousands</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Alex', role: 'Designer', text: '&quot;Finally an email app that doesn&apos;t make me want to scream!&quot;' },
              { name: 'Jordan', role: 'Developer', text: '&quot;The fastest email client I&apos;ve ever used. No competition.&quot;' },
              { name: 'Sam', role: 'CEO', text: '&quot;Saved me 5 hours a week. Best decision ever.&quot;' }
            ].map((testimonial) => (
              <div key={testimonial.name} className="border-2 border-orange-200 rounded-2xl p-6 bg-gradient-to-br from-orange-50 to-pink-50">
                <p className="text-gray-600 mb-4">{testimonial.text}</p>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            Pricing That&apos;s Fair
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Casual', price: 'Free', color: 'orange' },
              { name: 'Professional', price: '$12/mo', color: 'pink', best: true },
              { name: 'Power User', price: '$29/mo', color: 'orange' }
            ].map((plan) => (
              <div key={plan.name} className={`rounded-3xl p-8 border-3 ${plan.color === 'orange' ? 'bg-orange-50 border-orange-300' : 'bg-pink-50 border-pink-300'} ${plan.best ? 'md:scale-105 shadow-xl' : ''}`}>
                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                <p className={`text-4xl font-black mb-6 bg-gradient-to-r ${plan.color === 'orange' ? 'from-orange-500 to-red-500' : 'from-pink-500 to-red-500'} bg-clip-text text-transparent`}>{plan.price}</p>
                <button className={`w-full py-3 rounded-full font-bold transition mb-6 ${plan.best ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white hover:from-pink-600 hover:to-red-600' : 'border-2 border-gray-400 hover:bg-gray-100'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-orange-400 to-pink-400 rounded-3xl py-16 px-8 shadow-lg">
          <h2 className="text-4xl font-black mb-4 text-white">Ready to Fall in Love with Email?</h2>
          <p className="text-lg mb-8 text-white font-semibold opacity-95">Join 50,000+ happy users</p>
          <Link href="/" className="bg-white text-pink-600 px-8 py-3 rounded-full hover:bg-gray-100 transition font-bold text-lg inline-block">
            Start Your Free Trial Today
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">✉️ MailFlow</h3>
            <p className="text-gray-400">Email, reimagined</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; 2024 MailFlow. All rights reserved. Made with ❤️</p>
        </div>
      </footer>
    </div>
  )
}
