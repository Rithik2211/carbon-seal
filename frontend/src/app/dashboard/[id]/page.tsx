'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '../../../store'
import { 
  Leaf, 
  BarChart3, 
  Users, 
  Activity, 
  TrendingUp, 
  Shield, 
  Clock,
  ArrowLeft,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

interface MonitoringData {
  projectId: string
  project: {
    name: string
    status: string
    contractAddress: string
    subnetId: string
  }
  metrics: {
    totalSupply: number
    totalMinted: number
    totalTransferred: number
    circulatingSupply: number
    tps: number
    activeValidators: number
    totalValidators: number
  }
  network: {
    health: any
    avaxInfo: any
  }
  tokenBalance: {
    address: string
    balance: number
    symbol: string
  }
  recentTransactions: any[]
  validators: any[]
  healthStatus: {
    overall: string
    network: string
    validators: string
    contract: string
    compliance: string
  }
  lastUpdated: number
}

export default function DashboardPage() {
  const params = useParams()
  const router = useRouter()
  const { account, isConnected } = useSelector((state: RootState) => state.wallet)
  const [monitoringData, setMonitoringData] = useState<MonitoringData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [logs, setLogs] = useState<any[]>([])

  const projectId = params.id as string

  useEffect(() => {
    if (!isConnected || !account) {
      router.push('/')
      return
    }

    fetchMonitoringData()
    fetchLogs()

    // Set up real-time updates
    const interval = setInterval(() => {
      fetchMonitoringData()
      fetchLogs()
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [projectId, isConnected, account])

  const fetchMonitoringData = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/monitor/${projectId}`)
      if (response.ok) {
        const data = await response.json()
        setMonitoringData(data)
      }
    } catch (error) {
      console.error('Failed to fetch monitoring data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchLogs = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/monitor/${projectId}/logs?limit=20`)
      if (response.ok) {
        const data = await response.json()
        setLogs(data.logs)
      }
    } catch (error) {
      console.error('Failed to fetch logs:', error)
    }
  }

  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-400'
      case 'warning': return 'text-yellow-400'
      case 'degraded': return 'text-orange-400'
      case 'critical': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '🟢'
      case 'warning': return '🟡'
      case 'degraded': return '🟠'
      case 'critical': return '🔴'
      default: return '⚪'
    }
  }

  if (!isConnected || !account) {
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-carbon-400 mx-auto mb-4"></div>
          <p>Loading monitoring data...</p>
        </div>
      </div>
    )
  }

  if (!monitoringData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400">Failed to load monitoring data</p>
          <button 
            onClick={fetchMonitoringData}
            className="mt-4 carbon-gradient px-4 py-2 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  // Chart data
  const tpsData = [
    { time: '00:00', tps: monitoringData.metrics.tps },
    { time: '04:00', tps: monitoringData.metrics.tps * 0.8 },
    { time: '08:00', tps: monitoringData.metrics.tps * 1.2 },
    { time: '12:00', tps: monitoringData.metrics.tps * 1.5 },
    { time: '16:00', tps: monitoringData.metrics.tps * 1.1 },
    { time: '20:00', tps: monitoringData.metrics.tps * 0.9 },
  ]

  const supplyData = [
    { name: 'Minted', value: monitoringData.metrics.totalMinted, color: '#22c55e' },
    { name: 'Transferred', value: monitoringData.metrics.totalTransferred, color: '#3b82f6' },
    { name: 'Circulating', value: monitoringData.metrics.circulatingSupply, color: '#f59e0b' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-white/20">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => router.push('/landing')}
            className="glass-button p-2 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-carbon-gradient rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Project Dashboard</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-300">
            Last updated: {new Date(monitoringData.lastUpdated).toLocaleTimeString()}
          </div>
          <button
            onClick={fetchMonitoringData}
            className="glass-button p-2 rounded-lg"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Project Info */}
      <section className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 rounded-xl mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold mb-2">{monitoringData.project.name}</h1>
                <p className="text-gray-300 mb-4">Project ID: {projectId}</p>
                <div className="flex items-center space-x-4 text-sm">
                  <span className={`px-3 py-1 rounded-full ${
                    monitoringData.project.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {monitoringData.project.status}
                  </span>
                  <span className="text-gray-400">
                    Contract: {monitoringData.project.contractAddress.slice(0, 8)}...{monitoringData.project.contractAddress.slice(-6)}
                  </span>
                  {monitoringData.project.subnetId && (
                    <span className="text-gray-400">
                      Subnet: {monitoringData.project.subnetId}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-carbon-400">
                  {monitoringData.tokenBalance.balance.toLocaleString()}
                </div>
                <div className="text-sm text-gray-400">{monitoringData.tokenBalance.symbol}</div>
              </div>
            </div>
          </div>

          {/* Health Status */}
          <div className="grid md:grid-cols-5 gap-4 mb-6">
            {Object.entries(monitoringData.healthStatus).map(([key, status]) => (
              <div key={key} className="glass-card p-4 rounded-lg text-center">
                <div className="text-2xl mb-2">{getHealthIcon(status)}</div>
                <div className="text-sm font-medium capitalize">{key}</div>
                <div className={`text-sm ${getHealthColor(status)}`}>{status}</div>
              </div>
            ))}
          </div>

          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-carbon-500/20 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-carbon-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Total Supply</div>
                  <div className="text-xl font-bold">{monitoringData.metrics.totalSupply.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">TPS</div>
                  <div className="text-xl font-bold">{monitoringData.metrics.tps}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Active Validators</div>
                  <div className="text-xl font-bold">{monitoringData.metrics.activeValidators}/{monitoringData.metrics.totalValidators}</div>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Circulating Supply</div>
                  <div className="text-xl font-bold">{monitoringData.metrics.circulatingSupply.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Transaction Per Second</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={tpsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
                  <Line type="monotone" dataKey="tps" stroke="#22c55e" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Supply Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={supplyData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {supplyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions & Logs */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {monitoringData.recentTransactions.map((tx, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                    <div>
                      <div className="font-medium">{tx.type}</div>
                      <div className="text-sm text-gray-400">{tx.hash.slice(0, 8)}...{tx.hash.slice(-6)}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{tx.amount.toLocaleString()}</div>
                      <div className="text-sm text-gray-400">{new Date(tx.timestamp).toLocaleTimeString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">System Logs</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {logs.map((log, index) => (
                  <div key={index} className={`p-2 rounded text-sm ${
                    log.level === 'error' ? 'bg-red-500/20 text-red-400' :
                    log.level === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    <div className="flex justify-between items-start">
                      <span>{log.message}</span>
                      <span className="text-xs opacity-75">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
