'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
// import { useSDK } from '@metamask/sdk-react'
import { RootState } from '../store'
import { setConnecting, setConnected, setAccount, setChainId, setError } from '../store/slices/walletSlice'
import { Wallet, Leaf, Shield, Zap, ArrowRight, CheckCircle } from 'lucide-react'

export default function IntroPage() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { account, isConnected } = useSelector((state: RootState) => state.wallet)
  // const { sdk, connected, connecting } = useSDK()
  const connecting = false
  
  const heroRef = useRef<HTMLDivElement>(null)
  const problemRef = useRef<HTMLDivElement>(null)
  const solutionRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isConnected && account) {
      router.push('/landing')
    }
  }, [isConnected, account, router])

  useEffect(() => {
    // Import GSAP dynamically to avoid SSR issues
    import('gsap').then(({ gsap }) => {
      // Hero animation
      gsap.fromTo(heroRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      )

    // Problem section animation
    gsap.fromTo(problemRef.current,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 1, delay: 0.5, ease: "power2.out" }
    )

    // Solution section animation
    gsap.fromTo(solutionRef.current,
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 1, delay: 1, ease: "power2.out" }
    )

    // Features animation
    gsap.fromTo(featuresRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, delay: 1.5, ease: "power2.out" }
    )

    // CTA animation
    gsap.fromTo(ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, delay: 2, ease: "back.out(1.7)" }
    )

    // Floating animation for cards
    gsap.to(".animate-float", {
      y: -20,
      duration: 3,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1
    })
    })
  }, [])

  const connectWallet = async () => {
    try {
      dispatch(setConnecting(true))
      dispatch(setError(null))
      
      // Mock wallet connection for demo
      const mockAccount = '0x' + Math.random().toString(36).substr(2, 40)
      dispatch(setAccount(mockAccount))
      dispatch(setConnected(true))
      dispatch(setChainId('43113')) // Fuji testnet
      
      router.push('/landing')
    } catch (error) {
      console.error('Connection error:', error)
      dispatch(setError('Failed to connect wallet'))
    } finally {
      dispatch(setConnecting(false))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-carbon-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>



      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 text-center px-6 py-20">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-carbon-400 to-blue-400 bg-clip-text text-transparent">
          CarbonSeal
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          The future of carbon credits is here. Issue, tokenize, and trade carbon credits 
          with encrypted ESG compliance proofs on Avalanche.
        </p>
        <div className="flex justify-center space-x-4">
          <div className="glass-card px-4 py-2 rounded-lg">
            <span className="text-carbon-400 font-semibold">✓ Verified</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-lg">
            <span className="text-blue-400 font-semibold">🔒 Encrypted</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-lg">
            <span className="text-green-400 font-semibold">⚡ Fast</span>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section ref={problemRef} className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">The Carbon Credit Problem</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-xl animate-float">
              <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fragmented & Unverifiable</h3>
              <p className="text-gray-300">
                Carbon credits are scattered across multiple registries with no unified verification system.
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Double Counting</h3>
              <p className="text-gray-300">
                Credits are often sold multiple times or counted in multiple jurisdictions.
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Poor Compliance</h3>
              <p className="text-gray-300">
                ESG compliance is hard to audit and verify transparently across organizations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section ref={solutionRef} className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">The Blockchain Solution</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-carbon-400">
                Encrypted ESG Compliance Hub
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-carbon-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span>No-code carbon project creation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-carbon-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span>Encrypted ESG compliance proofs</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-carbon-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span>Real-time monitoring & validation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-carbon-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span>Built on Avalanche for speed & security</span>
                </li>
              </ul>
            </div>
            
            <div className="glass-card p-8 rounded-xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-carbon-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-semibold mb-4">Carbon Credit Tokenization</h4>
                <p className="text-gray-300 mb-6">
                  Transform carbon credits into tradeable tokens with built-in compliance verification.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="glass-card p-3 rounded-lg">
                    <div className="text-carbon-400 font-bold">1000+ TPS</div>
                    <div className="text-gray-400">Transaction Speed</div>
                  </div>
                  <div className="glass-card p-3 rounded-lg">
                    <div className="text-carbon-400 font-bold">99.9%</div>
                    <div className="text-gray-400">Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Drag & Drop Builder', desc: 'Visual ESG process builder' },
              { icon: '🔐', title: 'Encrypted Storage', desc: 'Secure compliance proofs' },
              { icon: '📊', title: 'Real-time Monitoring', desc: 'Live project metrics' },
              { icon: '🌱', title: 'Template Library', desc: 'Reusable project templates' },
            ].map((feature, index) => (
              <div key={index} className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-transform">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="relative z-10 px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Carbon Credits?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the future of sustainable finance with CarbonSeal
          </p>
          <button
            onClick={connectWallet}
            disabled={connecting}
            className="carbon-gradient px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 mx-auto hover:scale-105 transition-transform carbon-glow"
          >
            <span>{connecting ? 'Connecting...' : 'Get Started'}</span>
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
