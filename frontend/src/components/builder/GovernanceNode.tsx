import { memo } from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { Users } from 'lucide-react'

interface GovernanceNodeProps {
  data: {
    label: string
    governanceType?: string
    votingPeriod?: number
    quorum?: number
  }
}

const GovernanceNode = memo(({ data }: GovernanceNodeProps) => {
  return (
    <div className="glass-card p-4 rounded-lg min-w-[200px] border-2 border-purple-500/30">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-purple-500" />
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
          <Users className="w-4 h-4 text-purple-400" />
        </div>
        <h3 className="font-semibold text-sm">{data.label}</h3>
      </div>
      
      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-400">Type:</span>
          <span className="ml-2">{data.governanceType || 'DAO'}</span>
        </div>
        <div>
          <span className="text-gray-400">Voting Period:</span>
          <span className="ml-2">{data.votingPeriod || 7} days</span>
        </div>
        <div>
          <span className="text-gray-400">Quorum:</span>
          <span className="ml-2">{data.quorum || 51}%</span>
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-purple-500" />
    </div>
  )
})

GovernanceNode.displayName = 'GovernanceNode'

export default GovernanceNode
