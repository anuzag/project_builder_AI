import { Request, Response } from 'express';
import { geminiService } from '../services/gemini.service';
import { chatTools } from '../mcp/chatTools';

export const handleChat = async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, projectId, history } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    // Call Gemini
    const aiResponse = await geminiService.chatWithAI(history || [], message);

    // If a project is specified, save history
    if (projectId) {
      const newHistory = [
        ...(history || []),
        { role: 'user', message },
        { role: 'ai', message: aiResponse }
      ];
      await chatTools.saveChatHistory(projectId, newHistory);
    }

    res.status(200).json({ reply: aiResponse });
  } catch (error: any) {
    console.error('Error handling chat:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
};
