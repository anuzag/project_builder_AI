"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatTools = void 0;
const insforge_service_1 = require("../services/insforge.service");
exports.chatTools = {
    async saveChatHistory(projectId, messages) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('chat_history')
            .insert([{
                project_id: projectId,
                messages: messages
            }])
            .select()
            .single();
        if (error)
            throw new Error(error.message);
        return data;
    },
    async getChatHistory(projectId) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('chat_history')
            .select('*')
            .eq('project_id', projectId)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();
        if (error && error.code !== 'PGRST116')
            throw new Error(error.message);
        return data;
    }
};
