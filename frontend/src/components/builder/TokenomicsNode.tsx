import { memo } from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { Coins } from 'lucide-react'

interface TokenomicsNodeProps {
  data: {
    label: string
    totalSupply?: number
    issuanceRate?: number
    expiryDate?: string
  }
}

const TokenomicsNode = memo(({ data }: TokenomicsNodeProps) => {
  return (
    <div className="glass-card p-4 rounded-lg min-w-[200px] border-2 border-blue-500/30">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-blue-500" />
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
          <Coins className="w-4 h-4 text-blue-400" />
        </div>
        <h3 className="font-semibold text-sm">{data.label}</h3>
      </div>
      
      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-400">Total Supply:</span>
          <span className="ml-2">{data.totalSupply?.toLocaleString() || 'Not set'}</span>
        </div>
        <div>
          <span className="text-gray-400">Issuance Rate:</span>
          <span className="ml-2">{data.issuanceRate?.toLocaleString() || 'Not set'}/day</span>
        </div>
        <div>
          <span className="text-gray-400">Expiry:</span>
          <span className="ml-2">{data.expiryDate || 'Not set'}</span>
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-blue-500" />
      <Handle type="source" position={Position.Left} className="w-3 h-3 bg-blue-500" />
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-blue-500" />
    </div>
  )
})

TokenomicsNode.displayName = 'TokenomicsNode'

export default TokenomicsNode
