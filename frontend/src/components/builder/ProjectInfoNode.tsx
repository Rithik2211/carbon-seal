import { memo } from 'react'
import { Handle, Position } from 'react-flow-renderer'
import { FileText } from 'lucide-react'

interface ProjectInfoNodeProps {
  data: {
    label: string
    name?: string
    description?: string
    location?: string
    sector?: string
  }
}

const ProjectInfoNode = memo(({ data }: ProjectInfoNodeProps) => {
  return (
    <div className="glass-card p-4 rounded-lg min-w-[200px] border-2 border-carbon-500/30">
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-carbon-500" />
      
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-8 h-8 bg-carbon-500/20 rounded-lg flex items-center justify-center">
          <FileText className="w-4 h-4 text-carbon-400" />
        </div>
        <h3 className="font-semibold text-sm">{data.label}</h3>
      </div>
      
      <div className="space-y-2 text-xs">
        <div>
          <span className="text-gray-400">Name:</span>
          <span className="ml-2">{data.name || 'Not set'}</span>
        </div>
        <div>
          <span className="text-gray-400">Location:</span>
          <span className="ml-2">{data.location || 'Not set'}</span>
        </div>
        <div>
          <span className="text-gray-400">Sector:</span>
          <span className="ml-2">{data.sector || 'Not set'}</span>
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-carbon-500" />
    </div>
  )
})

ProjectInfoNode.displayName = 'ProjectInfoNode'

export default ProjectInfoNode
