'use client'

import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector, useDispatch } from 'react-redux'
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  NodeTypes,
} from 'react-flow-renderer'
import { RootState } from '../../store'
import { addProject } from '../../store/slices/projectSlice'
import { Leaf, Save, Play, Settings, FileText, Users, Shield, BarChart3, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ProjectInfoNode from '../../components/builder/ProjectInfoNode'
import TokenomicsNode from '../../components/builder/TokenomicsNode'
import ValidatorNode from '../../components/builder/ValidatorNode'
import GovernanceNode from '../../components/builder/GovernanceNode'
import ComplianceNode from '../../components/builder/ComplianceNode'

const nodeTypes: NodeTypes = {
  projectInfo: ProjectInfoNode,
  tokenomics: TokenomicsNode,
  validator: ValidatorNode,
  governance: GovernanceNode,
  compliance: ComplianceNode,
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'projectInfo',
    position: { x: 250, y: 100 },
    data: { label: 'Project Info' },
  },
  {
    id: '2',
    type: 'tokenomics',
    position: { x: 250, y: 300 },
    data: { label: 'Tokenomics' },
  },
  {
    id: '3',
    type: 'validator',
    position: { x: 50, y: 500 },
    data: { label: 'Validators' },
  },
  {
    id: '4',
    type: 'governance',
    position: { x: 450, y: 500 },
    data: { label: 'Governance' },
  },
  {
    id: '5',
    type: 'compliance',
    position: { x: 250, y: 700 },
    data: { label: 'Compliance' },
  },
]

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e2-3', source: '2', target: '3' },
  { id: 'e2-4', source: '2', target: '4' },
  { id: 'e3-5', source: '3', target: '5' },
  { id: 'e4-5', source: '4', target: '5' },
]

export default function BuilderPage() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { account, isConnected } = useSelector((state: RootState) => state.wallet)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [isDeploying, setIsDeploying] = useState(false)
  const [projectConfig, setProjectConfig] = useState({
    name: '',
    description: '',
    location: '',
    sector: 'forest',
    totalSupply: 1000000,
    issuanceRate: 1000,
    expiryDate: '',
    validators: [],
    governance: {},
    complianceProofs: [],
  })

  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  const updateNodeData = useCallback((nodeId: string, data: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } }
        }
        return node
      })
    )
  }, [setNodes])

  const saveTemplate = async () => {
    try {
      const template = {
        name: projectConfig.name || 'Untitled Template',
        description: projectConfig.description || 'Carbon credit project template',
        category: 'carbon-credits',
        config: {
          nodes,
          edges,
          projectConfig,
        },
        isPublic: false,
        creatorAddress: account,
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/template/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(template),
      })

      if (response.ok) {
        alert('Template saved successfully!')
      } else {
        throw new Error('Failed to save template')
      }
    } catch (error) {
      console.error('Save template error:', error)
      alert('Failed to save template')
    }
  }

  const deployProject = async () => {
    if (!projectConfig.name || !projectConfig.description) {
      alert('Please fill in project name and description')
      return
    }

    setIsDeploying(true)
    try {
      const deploymentData = {
        projectConfig: {
          ...projectConfig,
          deploySubnet: true,
          chainId: 'C',
        },
        deployerAddress: account,
        deployerPrivateKey: '', // In production, this would be handled securely
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/project/deploy`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(deploymentData),
      })

      if (response.ok) {
        const result = await response.json()
        
        // Add project to Redux store
        const newProject = {
          id: result.projectId,
          name: projectConfig.name,
          description: projectConfig.description,
          location: projectConfig.location,
          sector: projectConfig.sector,
          totalSupply: projectConfig.totalSupply,
          issuanceRate: projectConfig.issuanceRate,
          expiryDate: projectConfig.expiryDate,
          validators: projectConfig.validators,
          governance: projectConfig.governance,
          complianceProofs: projectConfig.complianceProofs,
          deployerAddress: account!,
          status: 'active' as const,
          contractAddress: result.deployment.tokenContract.contractAddress,
          subnetId: result.deployment.subnet?.subnetId,
          createdAt: new Date().toISOString(),
          deployedAt: new Date().toISOString(),
        }
        
        dispatch(addProject(newProject))
        
        alert('Project deployed successfully!')
        router.push(`/dashboard/${result.projectId}`)
      } else {
        throw new Error('Failed to deploy project')
      }
    } catch (error) {
      console.error('Deploy error:', error)
      alert('Failed to deploy project')
    } finally {
      setIsDeploying(false)
    }
  }

  if (!isConnected || !account) {
    router.push('/')
    return null
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b border-white/20">
        <div className="flex items-center space-x-4">
          <Link 
            href="/landing"
            className="glass-button px-3 py-2 rounded-lg flex items-center space-x-2 hover:scale-105 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-carbon-gradient rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">CarbonSeal Builder</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <Link 
            href="/templates"
            className="glass-button px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Templates</span>
          </Link>
          
          <button
            onClick={saveTemplate}
            className="glass-button px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Template</span>
          </button>
          
          <button
            onClick={deployProject}
            disabled={isDeploying}
            className="carbon-gradient px-6 py-2 rounded-lg font-medium flex items-center space-x-2 hover:scale-105 transition-transform"
          >
            <Play className="w-4 h-4" />
            <span>{isDeploying ? 'Deploying...' : 'Deploy Project'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* React Flow Canvas */}
        <div className="flex-1" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            className="bg-slate-800"
          >
            <Controls className="glass-card" />
            <Background />
            <MiniMap className="glass-card" />
          </ReactFlow>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-slate-800/50 border-l border-white/20 p-4 overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Project Configuration</h3>
          
          {selectedNode ? (
            <div className="space-y-4">
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-medium mb-2">{selectedNode.data.label}</h4>
                <p className="text-sm text-gray-300">Configure this node's properties</p>
              </div>
              
              {/* Node-specific configuration forms would go here */}
              <div className="glass-card p-4 rounded-lg">
                <p className="text-sm text-gray-300">
                  Configuration options for {selectedNode.type} node
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-medium mb-2">Project Overview</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Project Name</label>
                    <input
                      type="text"
                      value={projectConfig.name}
                      onChange={(e) => setProjectConfig({ ...projectConfig, name: e.target.value })}
                      className="w-full bg-slate-700 border border-white/20 rounded-lg px-3 py-2 text-white"
                      placeholder="Enter project name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                      value={projectConfig.description}
                      onChange={(e) => setProjectConfig({ ...projectConfig, description: e.target.value })}
                      className="w-full bg-slate-700 border border-white/20 rounded-lg px-3 py-2 text-white"
                      rows={3}
                      placeholder="Enter project description"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Location</label>
                    <input
                      type="text"
                      value={projectConfig.location}
                      onChange={(e) => setProjectConfig({ ...projectConfig, location: e.target.value })}
                      className="w-full bg-slate-700 border border-white/20 rounded-lg px-3 py-2 text-white"
                      placeholder="Enter project location"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Sector</label>
                    <select
                      value={projectConfig.sector}
                      onChange={(e) => setProjectConfig({ ...projectConfig, sector: e.target.value })}
                      className="w-full bg-slate-700 border border-white/20 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="forest">Forest Conservation</option>
                      <option value="renewable-energy">Renewable Energy</option>
                      <option value="ocean-conservation">Ocean Conservation</option>
                      <option value="agriculture">Sustainable Agriculture</option>
                      <option value="waste-management">Waste Management</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="glass-card p-4 rounded-lg">
                <h4 className="font-medium mb-2">Quick Stats</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400">Nodes</div>
                    <div className="font-semibold">{nodes.length}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Connections</div>
                    <div className="font-semibold">{edges.length}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
