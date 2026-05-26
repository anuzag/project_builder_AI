"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blueprintTools = void 0;
const insforge_service_1 = require("../services/insforge.service");
exports.blueprintTools = {
    async saveBlueprint(projectId, blueprintData) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('blueprints')
            .insert([{
                project_id: projectId,
                tech_stack: blueprintData.techStack,
                roadmap: blueprintData.roadmap,
                architecture: blueprintData.architecture,
                database_schema: blueprintData.databaseSchema,
                api_routes: blueprintData.apiRoutes,
                ai_prompts: blueprintData.aiPrompts
            }])
            .select()
            .single();
        if (error)
            throw new Error(error.message);
        return data;
    },
    async getBlueprint(projectId) {
        const { data, error } = await insforge_service_1.insforge.database
            .from('blueprints')
            .select('*')
            .eq('project_id', projectId)
            .single();
        if (error && error.code !== 'PGRST116')
            throw new Error(error.message);
        return data;
    }
};
