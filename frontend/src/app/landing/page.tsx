'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { Leaf, ArrowRight, Shield, Zap, BarChart3, Users, FileText, Globe, Plus } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const router = useRouter()
  const { account, isConnected } = useSelector((state: RootState) => state.wallet)

  useEffect(() => {
    if (!isConnected || !account) {
      router.push('/')
    }
  }, [isConnected, account, router])

  const handleCreateProject = () => {
    router.push('/builder')
  }

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure & Encrypted',
      description: 'All ESG compliance proofs are encrypted and stored securely on-chain'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Lightning Fast',
      description: 'Built on Avalanche for sub-second finality and 1000+ TPS'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Real-time Monitoring',
      description: 'Track your carbon credits and compliance status in real-time'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Multi-validator Network',
      description: 'Distributed validation ensures trust and transparency'
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'ESG Compliance',
      description: 'Built-in ESG standards and automated compliance checking'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Access',
      description: 'Access from anywhere with web3 wallet integration'
    }
  ]

  if (!isConnected || !account) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-carbon-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>



      {/* Hero Section */}
      <section className="relative z-10 text-center px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to <span className="bg-gradient-to-r from-carbon-400 to-blue-400 bg-clip-text text-transparent">CarbonSeal</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Create, deploy, and monitor carbon credit projects with encrypted ESG compliance proofs. 
            Everything you need to tokenize sustainability on Avalanche.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleCreateProject}
              className="carbon-gradient px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 hover:scale-105 transition-transform carbon-glow"
            >
              <span>Create Carbon Credit Project</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => router.push('/dashboard')}
              className="glass-button px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-transform"
            >
              View Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="glass-card p-6 rounded-xl hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-carbon-500/20 rounded-lg flex items-center justify-center mb-4 text-carbon-400">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Quick Actions</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="/builder" 
              className="carbon-gradient px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 hover:scale-105 transition-transform"
            >
              <Plus className="w-5 h-5" />
              <span>Create New Project</span>
            </Link>
            <Link 
              href="/templates" 
              className="glass-button px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 hover:scale-105 transition-transform"
            >
              <FileText className="w-5 h-5" />
              <span>Browse Templates</span>
            </Link>
            <Link 
              href="/dashboard/1" 
              className="glass-button px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 hover:scale-105 transition-transform"
            >
              <BarChart3 className="w-5 h-5" />
              <span>View Dashboard</span>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-carbon-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Design Your Project</h3>
              <p className="text-gray-300">
                Use our drag-and-drop builder to create your carbon credit project with ESG compliance requirements.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-carbon-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Deploy to Avalanche</h3>
              <p className="text-gray-300">
                Deploy your project to Avalanche Fuji testnet with one click. Get your own subnet and carbon tokens.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-carbon-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Monitor & Trade</h3>
              <p className="text-gray-300">
                Monitor your project in real-time, mint carbon credits, and trade them on the open market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="glass-card p-6 rounded-xl">
              <div className="text-3xl font-bold text-carbon-400 mb-2">1000+</div>
              <div className="text-gray-300">TPS</div>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <div className="text-3xl font-bold text-carbon-400 mb-2">99.9%</div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <div className="text-3xl font-bold text-carbon-400 mb-2">&lt;1s</div>
              <div className="text-gray-300">Finality</div>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <div className="text-3xl font-bold text-carbon-400 mb-2">$0.01</div>
              <div className="text-gray-300">Avg Fee</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Create Your First Carbon Credit Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the sustainable finance revolution with CarbonSeal
          </p>
          <button
            onClick={handleCreateProject}
            className="carbon-gradient px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 mx-auto hover:scale-105 transition-transform carbon-glow"
          >
            <span>Start Building</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 text-center text-gray-400">
        <p>© 2024 CarbonSeal. Built on Avalanche for a sustainable future.</p>
      </footer>
    </div>
  )
}
