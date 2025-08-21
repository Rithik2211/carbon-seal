'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { 
  Leaf, 
  Search, 
  Filter, 
  Download, 
  Star, 
  Eye,
  Plus,
  ArrowLeft
} from 'lucide-react'

interface Template {
  id: string
  name: string
  description: string
  category: string
  isPublic: boolean
  creatorAddress: string
  usageCount: number
  createdAt: string
  updatedAt?: string
}

export default function TemplatesPage() {
  const router = useRouter()
  const { account, isConnected } = useSelector((state: RootState) => state.wallet)
  const [templates, setTemplates] = useState<Template[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [view, setView] = useState<'public' | 'my'>('public')

  useEffect(() => {
    if (!isConnected || !account) {
      router.push('/')
      return
    }

    fetchTemplates()
    fetchCategories()
  }, [isConnected, account, selectedCategory, searchQuery, view])

  const fetchTemplates = async () => {
    try {
      setIsLoading(true)
      let url = ''
      
      if (view === 'public') {
        url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/template/public/list`
        if (selectedCategory) {
          url += `?category=${selectedCategory}`
        }
      } else {
        url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/template/user/${account}`
      }

      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        setTemplates(data.templates || [])
      }
    } catch (error) {
      console.error('Failed to fetch templates:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/template/categories/list`)
      if (response.ok) {
        const data = await response.json()
        setCategories(data.categories || [])
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const loadTemplate = async (templateId: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/template/${templateId}`)
      if (response.ok) {
        const data = await response.json()
        // In a real app, you would load this template into the builder
        router.push('/builder')
      }
    } catch (error) {
      console.error('Failed to load template:', error)
    }
  }

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (!isConnected || !account) {
    return null
  }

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
            <span className="text-xl font-bold">Template Library</span>
          </div>
        </div>
        
        <button
          onClick={() => router.push('/builder')}
          className="carbon-gradient px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:scale-105 transition-transform"
        >
          <Plus className="w-4 h-4" />
          <span>Create New</span>
        </button>
      </header>

      {/* Filters */}
      <section className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 rounded-xl mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* View Toggle */}
              <div className="flex bg-slate-700 rounded-lg p-1">
                <button
                  onClick={() => setView('public')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    view === 'public' ? 'bg-carbon-500 text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Public Templates
                </button>
                <button
                  onClick={() => setView('my')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    view === 'my' ? 'bg-carbon-500 text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  My Templates
                </button>
              </div>

              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-white/20 rounded-lg text-white placeholder-gray-400"
                />
              </div>

              {/* Category Filter */}
              {view === 'public' && (
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 bg-slate-700 border border-white/20 rounded-lg text-white"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Templates Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-carbon-400 mx-auto mb-4"></div>
              <p>Loading templates...</p>
            </div>
          ) : filteredTemplates.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No templates found</h3>
              <p className="text-gray-400 mb-6">
                {view === 'public' 
                  ? 'No public templates match your search criteria.'
                  : 'You haven\'t created any templates yet.'
                }
              </p>
              <button
                onClick={() => router.push('/builder')}
                className="carbon-gradient px-6 py-3 rounded-lg font-medium hover:scale-105 transition-transform"
              >
                Create Your First Template
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => (
                <div key={template.id} className="glass-card p-6 rounded-xl hover:scale-105 transition-transform">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-carbon-500/20 rounded-lg flex items-center justify-center">
                        <Leaf className="w-4 h-4 text-carbon-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-gray-400">{template.category}</p>
                      </div>
                    </div>
                    {template.isPublic && (
                      <div className="flex items-center space-x-1 text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-xs">Public</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {template.description}
                  </p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{template.usageCount}</span>
                      </div>
                      <div>
                        {new Date(template.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => loadTemplate(template.id)}
                      className="flex-1 carbon-gradient px-4 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
                    >
                      <Download className="w-4 h-4 inline mr-2" />
                      Load Template
                    </button>
                    <button
                      onClick={() => router.push(`/builder?template=${template.id}`)}
                      className="glass-button px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Stats */}
          {view === 'public' && (
            <div className="mt-12">
              <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-4">Template Statistics</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-carbon-400">{templates.length}</div>
                    <div className="text-sm text-gray-400">Total Templates</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{categories.length}</div>
                    <div className="text-sm text-gray-400">Categories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">
                      {templates.reduce((sum, t) => sum + t.usageCount, 0)}
                    </div>
                    <div className="text-sm text-gray-400">Total Usage</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">
                      {templates.filter(t => t.isPublic).length}
                    </div>
                    <div className="text-sm text-gray-400">Public Templates</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
