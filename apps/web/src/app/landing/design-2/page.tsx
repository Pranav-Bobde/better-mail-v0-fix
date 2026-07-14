'use client'

import { ArrowRight, Mail, Sparkles, Lock, Users } from 'lucide-react'
import Link from 'next/link'

export default function Design2() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">MailFlow</div>
          <div className="flex gap-8 items-center">
            <a href="#features" className="text-gray-400 hover:text-white transition">Features</a>
            <a href="#pricing" className="text-gray-400 hover:text-white transition">Pricing</a>
            <Link href="/" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block bg-gray-900 border border-purple-500/50 rounded-full px-4 py-2 mb-6">
            <span className="text-purple-400 text-sm">✨ Introducing MailFlow Pro</span>
          </div>
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Email Reimagined
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            The modern email client built for creators, teams, and professionals. Fast, secure, and beautiful.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition flex items-center gap-2">
              Start Free <ArrowRight size={20} />
            </Link>
            <button className="border border-gray-700 px-8 py-3 rounded-lg hover:bg-gray-900 transition">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl h-96 flex items-center justify-center border border-gray-700">
          <Mail size={120} className="text-gray-600" />
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose MailFlow</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="border border-gray-800 rounded-xl p-8 bg-gray-900/50 hover:bg-gray-900 transition">
              <Sparkles size={32} className="text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">AI-Powered Writing</h3>
              <p className="text-gray-400">Let AI help you compose perfect emails with tone adjustments and instant suggestions</p>
            </div>
            <div className="border border-gray-800 rounded-xl p-8 bg-gray-900/50 hover:bg-gray-900 transition">
              <Lock size={32} className="text-pink-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Privacy First</h3>
              <p className="text-gray-400">End-to-end encryption keeps your emails safe. We never sell your data</p>
            </div>
            <div className="border border-gray-800 rounded-xl p-8 bg-gray-900/50 hover:bg-gray-900 transition">
              <Users size={32} className="text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Team Ready</h3>
              <p className="text-gray-400">Share folders, collaborate on drafts, and manage team inboxes effortlessly</p>
            </div>
            <div className="border border-gray-800 rounded-xl p-8 bg-gray-900/50 hover:bg-gray-900 transition">
              <Mail size={32} className="text-pink-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Universal</h3>
              <p className="text-gray-400">Works with Gmail, Outlook, and any IMAP account. Bring all emails to one place</p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center border border-gray-800 rounded-2xl p-12 bg-gray-900/50">
          <p className="text-2xl mb-6">"MailFlow completely changed how I manage email. I finally have time for what matters."</p>
          <p className="text-gray-400">Sarah Chen, Founder at TechStudio</p>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-6 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-4">Join the Email Revolution</h2>
          <p className="text-lg text-gray-400 mb-8">Get started free. No credit card required.</p>
          <Link href="/" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition font-semibold inline-block">
            Get Started Now
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">MailFlow</h3>
            <p className="text-gray-500">The future of email</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-600">
          <p>&copy; 2024 MailFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
