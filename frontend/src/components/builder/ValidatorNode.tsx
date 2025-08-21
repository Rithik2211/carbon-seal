import { memo } from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { Shield } from 'lucide-react'

interface ValidatorNodeProps {
  data: {
    label: string
    validators?: string[]
    minValidators?: number
  }
}

const ValidatorNode = memo(({ data }: ValidatorNodeProps) => {
  return (
    <div className="glass-card p-4 rounded-lg min-w-[200px] border-2 border-green-500/30">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-green-500" />
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
          <Shield className="w-4 h-4 text-green-400" />
        </div>
        <h3 className="font-semibold text-sm">{data.label}</h3>
      </div>
      
      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-400">Validators:</span>
          <span className="ml-2">{data.validators?.length || 0}</span>
        </div>
        <div>
          <span className="text-gray-400">Min Required:</span>
          <span className="ml-2">{data.minValidators || 3}</span>
        </div>
        {data.validators && data.validators.length > 0 && (
          <div className="text-xs text-gray-400">
            {data.validators.slice(0, 2).map((validator, index) => (
              <div key={index} className="truncate">
                {validator.slice(0, 8)}...{validator.slice(-6)}
              </div>
            ))}
            {data.validators.length > 2 && (
              <div>+{data.validators.length - 2} more</div>
            )}
          </div>
        )}
      </div>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-green-500" />
    </div>
  )
})

ValidatorNode.displayName = 'ValidatorNode'

export default ValidatorNode
