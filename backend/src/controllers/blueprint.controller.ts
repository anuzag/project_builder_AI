import { Request, Response } from 'express';
import { geminiService } from '../services/gemini.service';
import { projectTools } from '../mcp/projectTools';
import { blueprintTools } from '../mcp/blueprintTools';

let isGeneratingActive = false;

export const generateBlueprint = async (req: Request, res: Response): Promise<void> => {
  if (isGeneratingActive) {
    console.warn('Block concurrent blueprint generation request: A generation is already in progress');
    res.status(429).json({ error: 'A blueprint generation is already in progress. Please wait a moment.' });
    return;
  }

  isGeneratingActive = true;
  try {
    const { idea, projectName, userId, subscriptions } = req.body;
    console.log('Received generateBlueprint request:', { idea, projectName, userId, subscriptions });

    if (!idea || !projectName) {
      res.status(400).json({ error: 'idea and projectName are required' });
      isGeneratingActive = false;
      return;
    }

    // 1. Create Project in InsForge
    const project = await projectTools.createProject(userId || null, idea, projectName);
    
    // 2. Generate Blueprint using Gemini
    const blueprintData = await geminiService.generateBlueprint(idea, subscriptions);

    // 3. Save Blueprint to InsForge using MCP tools
    const savedBlueprint = await blueprintTools.saveBlueprint(project.id, blueprintData);

    res.status(200).json({
      project,
      blueprint: savedBlueprint
    });
  } catch (error: any) {
    console.error('Error generating blueprint:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  } finally {
    isGeneratingActive = false;
  }
};
