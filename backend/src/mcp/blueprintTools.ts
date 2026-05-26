import { insforge } from '../services/insforge.service';

export const blueprintTools = {
  async saveBlueprint(projectId: string, blueprintData: any) {
    const { data, error } = await insforge.database
      .from('blueprints')
      .insert([{
        project_id: projectId,
        tech_stack: blueprintData.techStack,
        roadmap: blueprintData.roadmap,
        architecture: blueprintData.architecture,
        database_schema: blueprintData.databaseSchema,
        api_routes: blueprintData.apiRoutes,
        ai_prompts: blueprintData.promptPipeline,
        system_design: blueprintData.systemDesign,
        project_overview: blueprintData.projectOverview,
        features: blueprintData.features,
        folder_structure: blueprintData.folderStructure
      }])
      .select()
      .single();

    if (error) {
      console.warn('Warning: Failed to persist blueprint to InsForge DB', error.message);
      return { id: 'local-blueprint-id', project_id: projectId, blueprint_data: blueprintData };
    }
    return data;
  },

  async getBlueprint(projectId: string) {
    const { data, error } = await insforge.database
      .from('blueprints')
      .select('*')
      .eq('project_id', projectId)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(error.message);
    return data;
  }
};
