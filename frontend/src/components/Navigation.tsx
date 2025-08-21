'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  BarChart3, 
  Settings, 
  FileText, 
  Plus,
  Menu,
  X,
  Leaf,
  Wallet
} from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { setConnected, setAccount, setConnecting } from '@/store/slices/walletSlice'

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const dispatch = useDispatch()
  const { isConnected, account, connecting } = useSelector((state: RootState) => state.wallet)

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/landing', label: 'Dashboard', icon: BarChart3 },
    { href: '/builder', label: 'Builder', icon: Plus },
    { href: '/templates', label: 'Templates', icon: FileText },
  ]

  const connectWallet = async () => {
    try {
      dispatch(setConnecting(true))
      // Mock wallet connection for demo
      const mockAccount = '0x' + Math.random().toString(36).substr(2, 40)
      dispatch(setAccount(mockAccount))
      dispatch(setConnected(true))
    } catch (error) {
      console.error('Connection error:', error)
    } finally {
      dispatch(setConnecting(false))
    }
  }

  const disconnectWallet = () => {
    dispatch(setConnected(false))
    dispatch(setAccount(null))
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:scale-105 transition-transform">
            <div className="w-8 h-8 bg-carbon-gradient rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">CarbonSeal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-carbon-500/20 text-carbon-400 border border-carbon-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Wallet Connection */}
          <div className="hidden md:flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-300">
                  {account?.slice(0, 6)}...{account?.slice(-4)}
                </div>
                <button
                  onClick={disconnectWallet}
                  className="glass-button px-4 py-2 rounded-lg text-sm hover:bg-red-500/20 hover:text-red-400 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={connecting}
                className="carbon-gradient px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 hover:scale-105 transition-transform"
              >
                <Wallet className="w-4 h-4" />
                <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700/50">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-carbon-500/20 text-carbon-400 border border-carbon-500/30'
                        : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
              
              {/* Mobile Wallet Connection */}
              <div className="pt-4 border-t border-slate-700/50">
                {isConnected ? (
                  <div className="px-3 py-2">
                    <div className="text-sm text-gray-300 mb-2">
                      {account?.slice(0, 6)}...{account?.slice(-4)}
                    </div>
                    <button
                      onClick={() => {
                        disconnectWallet()
                        setIsMobileMenuOpen(false)
                      }}
                      className="w-full glass-button px-4 py-2 rounded-lg text-sm hover:bg-red-500/20 hover:text-red-400 transition-colors"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      connectWallet()
                      setIsMobileMenuOpen(false)
                    }}
                    disabled={connecting}
                    className="w-full carbon-gradient px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center space-x-2 hover:scale-105 transition-transform"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
