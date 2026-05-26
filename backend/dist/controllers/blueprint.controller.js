"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateBlueprint = void 0;
const gemini_service_1 = require("../services/gemini.service");
const projectTools_1 = require("../mcp/projectTools");
const blueprintTools_1 = require("../mcp/blueprintTools");
const generateBlueprint = async (req, res) => {
    try {
        const { idea, projectName, userId } = req.body;
        if (!idea || !projectName) {
            res.status(400).json({ error: 'idea and projectName are required' });
            return;
        }
        // 1. Create Project in InsForge
        const project = await projectTools_1.projectTools.createProject(userId || null, idea, projectName);
        // 2. Generate Blueprint using Gemini
        const blueprintData = await gemini_service_1.geminiService.generateBlueprint(idea);
        // 3. Save Blueprint to InsForge using MCP tools
        const savedBlueprint = await blueprintTools_1.blueprintTools.saveBlueprint(project.id, blueprintData);
        res.status(200).json({
            project,
            blueprint: savedBlueprint
        });
    }
    catch (error) {
        console.error('Error generating blueprint:', error);
        res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
};
exports.generateBlueprint = generateBlueprint;
