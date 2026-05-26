"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectTools = void 0;
const insforge_service_1 = require("../services/insforge.service");
exports.projectTools = {
    async createProject(userId, idea, name) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('projects')
            .insert([{
                user_id: userId,
                project_idea: idea,
                project_name: name
            }])
            .select()
            .single();
        if (error)
            throw new Error(error.message);
        return data;
    },
    async getProject(projectId) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('projects')
            .select('*')
            .eq('id', projectId)
            .single();
        if (error)
            throw new Error(error.message);
        return data;
    }
};
