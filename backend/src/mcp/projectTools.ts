import { insforge } from '../services/insforge.service';

export const projectTools = {
  async createProject(userId: string | null, idea: string, name: string) {
    const { data, error } = await insforge.database
      .from('projects')
      .insert([{
        user_id: userId,
        project_idea: idea,
        project_name: name
      }])
      .select()
      .single();

    if (error) {
      console.warn('Warning: Failed to persist project to InsForge DB', error.message);
      return { id: 'local-project-id', project_idea: idea, project_name: name };
    }
    return data;
  },

  async getProject(projectId: string) {
    const { data, error } = await insforge.database
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single();

    if (error) throw new Error(error.message);
    return data;
  }
};
