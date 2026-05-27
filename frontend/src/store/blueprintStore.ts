import { create } from 'zustand'
import { api } from '@/lib/api'
import { insforge } from '@/lib/insforge'
import { useAuthStore } from '@/store/authStore'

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
  fetchProjects: () => Promise<void>
  fetchBlueprint: (projectId: string) => Promise<void>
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

  fetchProjects: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { data, error } = await insforge.database
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (data && !error) {
        const fetchedProjects: ProjectData[] = data.map((p: any) => ({
          id: p.id,
          title: p.project_name,
          date: new Date(p.created_at).toLocaleDateString(),
          status: 'Complete',
          iconType: 'Server'
        }));
        set({ projects: fetchedProjects });
      }
    } catch (err) {
      console.error("Failed to fetch projects", err);
    }
  },

  fetchBlueprint: async (projectId: string) => {
    try {
      const { data, error } = await insforge.database
        .from('blueprints')
        .select(`
          project_overview, tech_stack, features, roadmap, architecture, 
          database_schema, api_routes, folder_structure, ai_prompts, system_design,
          projects!inner(project_name)
        `)
        .eq('project_id', projectId)
        .single();

      if (data && !error) {
        // Map backend schema to frontend state
        const blueprint: BlueprintData = {
          projectOverview: data.project_overview || { projectName: data.projects?.project_name || 'Project' },
          techStack: data.tech_stack || { frontend: [], backend: [], database: [], deployment: [] },
          features: data.features || [],
          roadmap: data.roadmap || [],
          architecture: data.architecture,
          databaseSchema: data.database_schema || '',
          apiRoutes: data.api_routes || [],
          folderStructure: data.folder_structure || [],
          promptPipeline: data.ai_prompts || [],
          systemDesign: data.system_design || ''
        };
        
        set({ currentBlueprint: blueprint });
      } else {
        console.error("Failed to load blueprint details", error);
      }
    } catch (err) {
      console.error("Failed to fetch blueprint details", err);
    }
  },

  generateBlueprint: async (idea: string, projectName: string, subscriptions?: string) => {
    set({ isGenerating: true })
    
    try {
      const { data } = await api.post('/blueprint/generate', {
        idea,
        projectName,
        subscriptions
      });

      const generatedBlueprint = data.blueprint;
      let projectId = Date.now().toString();

      // Check if user is logged in and save to InsForge
      const user = useAuthStore.getState().user;
      if (user) {
        try {
          const finalProjectName = generatedBlueprint.projectOverview?.projectName || projectName;
          
          // 1. Create Project
          const { data: projectData, error: projectError } = await insforge.database
            .from('projects')
            .insert([{
              project_idea: idea,
              project_name: finalProjectName,
              user_id: user.id
            }])
            .select()
            .single();

          if (!projectError && projectData) {
            projectId = projectData.id;

            // 2. Save Blueprint
            await insforge.database
              .from('blueprints')
              .insert([{
                project_id: projectId,
                user_id: user.id,
                tech_stack: generatedBlueprint.techStack,
                roadmap: generatedBlueprint.roadmap,
                architecture: generatedBlueprint.architecture,
                database_schema: generatedBlueprint.databaseSchema,
                api_routes: generatedBlueprint.apiRoutes,
                ai_prompts: generatedBlueprint.promptPipeline,
                system_design: generatedBlueprint.systemDesign,
                project_overview: generatedBlueprint.projectOverview,
                features: generatedBlueprint.features,
                folder_structure: generatedBlueprint.folderStructure
              }]);
          }
        } catch (dbError) {
          console.error("Failed to save to InsForge DB", dbError);
        }
      }
      
      const finalProjectName = generatedBlueprint.projectOverview?.projectName || projectName;
      
      const newProject: ProjectData = {
        id: projectId,
        title: finalProjectName,
        date: new Date().toLocaleDateString(),
        status: 'Complete',
        iconType: 'Server'
      }

      const blueprint: BlueprintData = {
        projectOverview: generatedBlueprint.projectOverview,
        techStack: generatedBlueprint.techStack,
        features: generatedBlueprint.features || [],
        roadmap: generatedBlueprint.roadmap || [],
        architecture: generatedBlueprint.architecture,
        databaseSchema: generatedBlueprint.databaseSchema,
        apiRoutes: generatedBlueprint.apiRoutes,
        folderStructure: generatedBlueprint.folderStructure || [],
        promptPipeline: generatedBlueprint.promptPipeline || generatedBlueprint.ai_prompts || [],
        systemDesign: generatedBlueprint.systemDesign,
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
