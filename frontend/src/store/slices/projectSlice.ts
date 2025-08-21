import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CarbonProject {
  id: string
  name: string
  description: string
  location: string
  sector: string
  totalSupply: number
  issuanceRate: number
  expiryDate: string
  validators: string[]
  governance: any
  complianceProofs: any[]
  deployerAddress: string
  status: 'draft' | 'deploying' | 'active' | 'paused' | 'deleted'
  contractAddress?: string
  subnetId?: string
  createdAt: string
  deployedAt?: string
}

interface ProjectState {
  projects: CarbonProject[]
  currentProject: CarbonProject | null
  isLoading: boolean
  error: string | null
}

const initialState: ProjectState = {
  projects: [],
  currentProject: null,
  isLoading: false,
  error: null,
}

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    setProjects: (state, action: PayloadAction<CarbonProject[]>) => {
      state.projects = action.payload
    },
    addProject: (state, action: PayloadAction<CarbonProject>) => {
      state.projects.unshift(action.payload)
    },
    updateProject: (state, action: PayloadAction<{ id: string; updates: Partial<CarbonProject> }>) => {
      const index = state.projects.findIndex(p => p.id === action.payload.id)
      if (index !== -1) {
        state.projects[index] = { ...state.projects[index], ...action.payload.updates }
      }
    },
    setCurrentProject: (state, action: PayloadAction<CarbonProject | null>) => {
      state.currentProject = action.payload
    },
    removeProject: (state, action: PayloadAction<string>) => {
      state.projects = state.projects.filter(p => p.id !== action.payload)
    },
  },
})

export const {
  setLoading,
  setError,
  setProjects,
  addProject,
  updateProject,
  setCurrentProject,
  removeProject,
} = projectSlice.actions

export default projectSlice.reducer
