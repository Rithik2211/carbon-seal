import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ProjectTemplate {
  id: string
  name: string
  description: string
  category: string
  config: any
  isPublic: boolean
  creatorAddress: string
  usageCount: number
  createdAt: string
  updatedAt?: string
}

interface TemplateState {
  templates: ProjectTemplate[]
  publicTemplates: ProjectTemplate[]
  currentTemplate: ProjectTemplate | null
  isLoading: boolean
  error: string | null
  categories: string[]
}

const initialState: TemplateState = {
  templates: [],
  publicTemplates: [],
  currentTemplate: null,
  isLoading: false,
  error: null,
  categories: [],
}

const templateSlice = createSlice({
  name: 'template',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    setTemplates: (state, action: PayloadAction<ProjectTemplate[]>) => {
      state.templates = action.payload
    },
    setPublicTemplates: (state, action: PayloadAction<ProjectTemplate[]>) => {
      state.publicTemplates = action.payload
    },
    addTemplate: (state, action: PayloadAction<ProjectTemplate>) => {
      state.templates.unshift(action.payload)
    },
    updateTemplate: (state, action: PayloadAction<{ id: string; updates: Partial<ProjectTemplate> }>) => {
      const index = state.templates.findIndex(t => t.id === action.payload.id)
      if (index !== -1) {
        state.templates[index] = { ...state.templates[index], ...action.payload.updates }
      }
      
      const publicIndex = state.publicTemplates.findIndex(t => t.id === action.payload.id)
      if (publicIndex !== -1) {
        state.publicTemplates[publicIndex] = { ...state.publicTemplates[publicIndex], ...action.payload.updates }
      }
    },
    setCurrentTemplate: (state, action: PayloadAction<ProjectTemplate | null>) => {
      state.currentTemplate = action.payload
    },
    removeTemplate: (state, action: PayloadAction<string>) => {
      state.templates = state.templates.filter(t => t.id !== action.payload)
      state.publicTemplates = state.publicTemplates.filter(t => t.id !== action.payload)
    },
    setCategories: (state, action: PayloadAction<string[]>) => {
      state.categories = action.payload
    },
  },
})

export const {
  setLoading,
  setError,
  setTemplates,
  setPublicTemplates,
  addTemplate,
  updateTemplate,
  setCurrentTemplate,
  removeTemplate,
  setCategories,
} = templateSlice.actions

export default templateSlice.reducer
