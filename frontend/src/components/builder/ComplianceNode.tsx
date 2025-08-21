import { memo } from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { CheckCircle } from 'lucide-react'

interface ComplianceNodeProps {
  data: {
    label: string
    complianceProofs?: any[]
    standards?: string[]
    auditStatus?: string
  }
}

const ComplianceNode = memo(({ data }: ComplianceNodeProps) => {
  return (
    <div className="glass-card p-4 rounded-lg min-w-[200px] border-2 border-orange-500/30">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-orange-500" />
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-orange-500" />
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
          <CheckCircle className="w-4 h-4 text-orange-400" />
        </div>
        <h3 className="font-semibold text-sm">{data.label}</h3>
      </div>
      
      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-400">Proofs:</span>
          <span className="ml-2">{data.complianceProofs?.length || 0}</span>
        </div>
        <div>
          <span className="text-gray-400">Standards:</span>
          <span className="ml-2">{data.standards?.length || 0}</span>
        </div>
        <div>
          <span className="text-gray-400">Status:</span>
          <span className={`ml-2 ${
            data.auditStatus === 'passed' ? 'text-green-400' : 
            data.auditStatus === 'pending' ? 'text-yellow-400' : 'text-red-400'
          }`}>
            {data.auditStatus || 'Not audited'}
          </span>
        </div>
        {data.standards && data.standards.length > 0 && (
          <div className="text-xs text-gray-400">
            {data.standards.slice(0, 2).map((standard, index) => (
              <div key={index} className="truncate">
                {standard}
              </div>
            ))}
            {data.standards.length > 2 && (
              <div>+{data.standards.length - 2} more</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
})

ComplianceNode.displayName = 'ComplianceNode'

export default ComplianceNode
