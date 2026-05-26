import { insforge } from '../services/insforge.service';

export const chatTools = {
  async saveChatHistory(projectId: string, messages: any[]) {
    const { data, error } = await insforge.database
      .from('chat_history')
      .insert([{
        project_id: projectId,
        messages: messages
      }])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async getChatHistory(projectId: string) {
    const { data, error } = await insforge.database
      .from('chat_history')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(error.message);
    return data;
  }
};
