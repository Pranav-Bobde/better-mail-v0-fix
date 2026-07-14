'use client'

import { ArrowRight, Mail, Zap, Globe, Cpu } from 'lucide-react'
import Link from 'next/link'

export default function Design3() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-900/50 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">MailFlow</span>
          </div>
          <div className="flex gap-8 items-center">
            <a href="#features" className="text-purple-300 hover:text-white transition">Features</a>
            <a href="#pricing" className="text-purple-300 hover:text-white transition">Pricing</a>
            <Link href="/" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6 relative">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-blue-200 via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Master Your Inbox
          </h1>
          <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Organize, automate, and optimize your emails. MailFlow is the intelligent email platform for the modern professional.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition flex items-center gap-2 font-semibold">
              Start Now <ArrowRight size={20} />
            </Link>
            <button className="border border-purple-400/50 px-8 py-3 rounded-lg hover:bg-purple-500/10 transition">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-6 mb-20 grid md:grid-cols-3 gap-8">
        <div className="text-center">
          <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">50K+</p>
          <p className="text-purple-300">Active Users</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">99.9%</p>
          <p className="text-purple-300">Uptime</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">24/7</p>
          <p className="text-purple-300">Support</p>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Powerful Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-8">
              <Zap size={40} className="text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Lightning Performance</h3>
              <p className="text-purple-200">Load emails instantly with our optimized infrastructure</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-8">
              <Globe size={40} className="text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Global Reach</h3>
              <p className="text-purple-200">Access your emails from anywhere, on any device</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-8">
              <Cpu size={40} className="text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Smart Automation</h3>
              <p className="text-purple-200">AI-powered rules that learn from your email habits</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-8">
              <Mail size={40} className="text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Multi-Account</h3>
              <p className="text-purple-200">Manage all your email accounts in one unified interface</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Starter', price: 'Free', features: ['Up to 3 accounts', 'Basic search', 'Email support'] },
              { name: 'Pro', price: '$9.99', features: ['Unlimited accounts', 'Advanced filters', 'Priority support', 'AI writing assist'], highlighted: true },
              { name: 'Enterprise', price: 'Custom', features: ['Custom workflows', 'Team collaboration', 'Dedicated support'] }
            ].map((plan) => (
              <div key={plan.name} className={`rounded-xl p-8 border ${plan.highlighted ? 'bg-gradient-to-br from-cyan-900/50 to-blue-900/50 border-cyan-400/50' : 'bg-purple-900/30 border-purple-500/30'}`}>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-3xl font-bold mb-6">{plan.price}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="text-purple-200">✓ {f}</li>
                  ))}
                </ul>
                <button className={`w-full py-2 rounded-lg font-semibold transition ${plan.highlighted ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600' : 'border border-purple-400 hover:bg-purple-500/10'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Transform Your Email Today</h2>
          <p className="text-lg text-purple-200 mb-8">Join thousands of professionals using MailFlow</p>
          <Link href="/" className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition font-semibold inline-block">
            Start Free Trial
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 text-cyan-400">MailFlow</h3>
            <p className="text-purple-400">Modern email for everyone</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-purple-400">
              <li><a href="#" className="hover:text-cyan-400 transition">Features</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Pricing</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-purple-400">
              <li><a href="#" className="hover:text-cyan-400 transition">About</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Blog</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-purple-400">
              <li><a href="#" className="hover:text-cyan-400 transition">Privacy</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Terms</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-purple-500/20 pt-8 text-center text-purple-500">
          <p>&copy; 2024 MailFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
