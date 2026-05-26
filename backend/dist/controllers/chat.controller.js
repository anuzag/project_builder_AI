"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleChat = void 0;
const gemini_service_1 = require("../services/gemini.service");
const chatTools_1 = require("../mcp/chatTools");
const handleChat = async (req, res) => {
    try {
        const { message, projectId, history } = req.body;
        if (!message) {
            res.status(400).json({ error: 'Message is required' });
            return;
        }
        // Call Gemini
        const aiResponse = await gemini_service_1.geminiService.chatWithAI(history || [], message);
        // If a project is specified, save history
        if (projectId) {
            const newHistory = [
                ...(history || []),
                { role: 'user', message },
                { role: 'ai', message: aiResponse }
            ];
            await chatTools_1.chatTools.saveChatHistory(projectId, newHistory);
        }
        res.status(200).json({ reply: aiResponse });
    }
    catch (error) {
        console.error('Error handling chat:', error);
        res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
};
exports.handleChat = handleChat;
