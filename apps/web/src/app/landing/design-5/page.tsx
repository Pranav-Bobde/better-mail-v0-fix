'use client'

import { ArrowRight, Mail, CheckCircle2, Award, Briefcase } from 'lucide-react'
import Link from 'next/link'

export default function Design5() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">MailFlow</div>
          <div className="flex gap-12 items-center">
            <a href="#features" className="text-gray-700 hover:text-gray-900 transition text-sm uppercase tracking-wide">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900 transition text-sm uppercase tracking-wide">Pricing</a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition text-sm uppercase tracking-wide">Company</a>
            <Link href="/" className="bg-black text-white px-6 py-2.5 rounded-md hover:bg-gray-900 transition text-sm font-semibold">Request Access</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-40 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">Enterprise Email Platform</p>
          <h1 className="text-7xl font-bold mb-8 leading-tight">
            Professional Email, Refined
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Designed for discerning professionals who demand excellence. MailFlow combines sophisticated design with powerful functionality.
          </p>
          <div className="flex gap-6 justify-center">
            <Link href="/" className="bg-black text-white px-8 py-3.5 rounded-md hover:bg-gray-900 transition flex items-center gap-2 font-semibold">
              Start Free Trial <ArrowRight size={20} />
            </Link>
            <button className="border border-gray-300 px-8 py-3.5 rounded-md hover:bg-gray-50 transition font-semibold">
              View Documentation
            </button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mb-32">
        <div className="bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg h-96 flex items-center justify-center border border-gray-200">
          <Mail size={100} className="text-gray-300" />
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="py-20 px-6 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-gray-600 mb-12 uppercase tracking-wide text-sm">Trusted by Leading Organizations</p>
          <div className="grid md:grid-cols-5 gap-8 text-center">
            {['Microsoft', 'Google', 'Adobe', 'Figma', 'Vercel'].map((company) => (
              <p key={company} className="text-gray-400 font-semibold">{company}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20">Uncompromising Excellence</h2>
          <div className="space-y-20">
            {[
              {
                title: 'Intelligent Organization',
                description: 'Advanced categorization and search powered by machine learning. Find what you need in seconds.',
                icon: CheckCircle2,
                image: 'from-slate-100 to-slate-50'
              },
              {
                title: 'Enterprise Security',
                description: 'Military-grade encryption, SOC 2 compliance, and advanced threat detection keep your data secure.',
                icon: Award,
                image: 'from-slate-50 to-slate-100'
              },
              {
                title: 'Team Collaboration',
                description: 'Share, delegate, and collaborate seamlessly. Built for teams that demand productivity.',
                icon: Briefcase,
                image: 'from-slate-100 to-slate-50'
              }
            ].map((feature, idx) => (
              <div key={idx} className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                <div className={idx % 2 === 1 ? 'md:col-start-2' : ''}>
                  <h3 className="text-3xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-3">
                    {['Essential feature one', 'Critical capability two', 'Advanced functionality three'].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-gray-600">
                        <span className="text-black">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-gradient-to-br ${feature.image} rounded-lg h-80 border border-gray-200`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-20 px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">99.99%</p>
              <p className="text-gray-400">Uptime SLA</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">500ms</p>
              <p className="text-gray-400">Average Response</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">24/7</p>
              <p className="text-gray-400">Expert Support</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">40K+</p>
              <p className="text-gray-400">Companies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div id="pricing" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-widest text-gray-600 mb-4">Transparent Pricing</p>
            <h2 className="text-5xl font-bold">Plans for Every Need</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Professional',
                price: '$29',
                period: '/month',
                description: 'For individual professionals'
              },
              {
                name: 'Business',
                price: '$99',
                period: '/month',
                description: 'For growing teams',
                featured: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: 'contact us',
                description: 'For large organizations'
              }
            ].map((plan) => (
              <div key={plan.name} className={`rounded-lg border p-8 ${plan.featured ? 'bg-black text-white border-black' : 'bg-white border-gray-200'}`}>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={plan.featured ? 'text-gray-400 mb-8' : 'text-gray-600 mb-8'}>{plan.description}</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={plan.featured ? 'text-gray-400' : 'text-gray-600'}>{plan.period}</span>
                </div>
                <button className={`w-full py-3 rounded-md font-semibold transition mb-8 ${plan.featured ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-900'}`}>
                  {plan.featured ? 'Get Started' : 'Request Demo'}
                </button>
                <ul className="space-y-3">
                  {['Feature one', 'Feature two', 'Feature three'].map((feature) => (
                    <li key={feature} className={plan.featured ? 'text-gray-300' : 'text-gray-600'}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-32 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to upgrade your email?</h2>
          <p className="text-xl text-gray-600 mb-12">Join leading teams already experiencing the difference.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/" className="bg-black text-white px-8 py-3.5 rounded-md hover:bg-gray-900 transition font-semibold">
              Start Free Trial
            </Link>
            <button className="border border-gray-300 px-8 py-3.5 rounded-md hover:bg-white transition font-semibold">
              Schedule Call
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div>
              <h3 className="text-white font-bold mb-4">MailFlow</h3>
              <p className="text-sm">Professional email for the modern workplace.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
                <li><a href="#" className="hover:text-white transition">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex md:flex-row flex-col justify-between items-center">
            <p className="text-sm">&copy; 2024 MailFlow. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition">Twitter</a>
              <a href="#" className="hover:text-white transition">LinkedIn</a>
              <a href="#" className="hover:text-white transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
