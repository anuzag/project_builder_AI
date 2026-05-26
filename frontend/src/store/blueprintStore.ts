import { create } from 'zustand'
import { api } from '@/lib/api'

export interface ProjectData {
  id: string
  title: string
  date: string
  status: string
  iconType: 'Server' | 'Database' | 'Cpu'
}

export interface BlueprintData {
  projectOverview?: {
    projectName: string
    description: string
    complexity: string
    estimatedTimeline: string
    estimatedBudget: string
  }
  techStack: {
    frontend: string[]
    backend: string[]
    database: string[]
    deployment: string[]
    aiServices?: string[]
  }
  features: string[]
  roadmap: Array<{ phase: string; duration?: string; tasks: string[] }>
  architecture?: {
    nodes: Array<{ id: string; label: string; type: string }>
    edges: Array<{ source: string; target: string; label?: string }>
  }
  databaseSchema: string
  apiRoutes: Array<{ method: string; path: string; description: string }>
  folderStructure: string[]
  promptPipeline: Array<{ step: number; title: string; description?: string; prompt: string }>
  systemDesign?: string
}

interface BlueprintState {
  projects: ProjectData[]
  currentBlueprint: BlueprintData | null
  isGenerating: boolean
  completedPrompts: string[]
  generateBlueprint: (idea: string, projectName: string, subscriptions?: string) => Promise<void>
  markPromptComplete: (promptTitle: string) => void
}

export const useBlueprintStore = create<BlueprintState>((set) => ({
  projects: [],
  currentBlueprint: null,
  isGenerating: false,
  completedPrompts: [],
  
  markPromptComplete: (promptTitle: string) => {
    set((state) => ({
      completedPrompts: state.completedPrompts.includes(promptTitle) 
        ? state.completedPrompts.filter(p => p !== promptTitle)
        : [...state.completedPrompts, promptTitle]
    }))
  },

  generateBlueprint: async (idea: string, projectName: string, subscriptions?: string) => {
    set({ isGenerating: true })
    
    try {
      const { data } = await api.post('/blueprint/generate', {
        idea,
        projectName,
        subscriptions
      });
      
      const newProject: ProjectData = {
        id: data.project.id,
        title: data.project.project_name,
        date: new Date(data.project.created_at).toLocaleDateString(),
        status: 'Complete',
        iconType: 'Server'
      }

      const blueprint: BlueprintData = {
        projectOverview: data.blueprint.projectOverview || data.blueprint.project_overview || data.blueprint.blueprint_data?.projectOverview || data.blueprint.blueprint_data?.project_overview,
        techStack: data.blueprint.techStack || data.blueprint.tech_stack || data.blueprint.blueprint_data?.techStack || data.blueprint.blueprint_data?.tech_stack,
        features: data.blueprint.features || data.blueprint.blueprint_data?.features || [],
        roadmap: data.blueprint.roadmap || data.blueprint.blueprint_data?.roadmap || [],
        architecture: data.blueprint.architecture || data.blueprint.blueprint_data?.architecture,
        databaseSchema: data.blueprint.databaseSchema || data.blueprint.database_schema || data.blueprint.blueprint_data?.databaseSchema || data.blueprint.blueprint_data?.database_schema,
        apiRoutes: data.blueprint.apiRoutes || data.blueprint.api_routes || data.blueprint.blueprint_data?.apiRoutes || data.blueprint.blueprint_data?.api_routes,
        folderStructure: data.blueprint.folderStructure || data.blueprint.folder_structure || data.blueprint.blueprint_data?.folderStructure || data.blueprint.blueprint_data?.folder_structure || [],
        promptPipeline: data.blueprint.promptPipeline || data.blueprint.prompt_pipeline || data.blueprint.ai_prompts || data.blueprint.blueprint_data?.promptPipeline || data.blueprint.blueprint_data?.prompt_pipeline || data.blueprint.blueprint_data?.ai_prompts || [],
        systemDesign: data.blueprint.systemDesign || data.blueprint.system_design || data.blueprint.blueprint_data?.systemDesign || data.blueprint.blueprint_data?.system_design,
      }

      set((state) => ({
        projects: [newProject, ...state.projects],
        currentBlueprint: blueprint,
        completedPrompts: [],
        isGenerating: false
      }))
    } catch (error) {
      console.error("Blueprint generation failed:", error)
      set({ isGenerating: false })
      throw error
    }
  }
}))
