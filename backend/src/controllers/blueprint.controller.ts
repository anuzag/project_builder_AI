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

    // Generate Blueprint using Gemini
    const blueprintData = await geminiService.generateBlueprint(idea, subscriptions);

    res.status(200).json({
      blueprint: blueprintData
    });
  } catch (error: any) {
    console.error('Error generating blueprint:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  } finally {
    isGeneratingActive = false;
  }
};
