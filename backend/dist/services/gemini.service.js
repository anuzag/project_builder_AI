"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.geminiService = void 0;
const genai_1 = require("@google/genai");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const ai = new genai_1.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const BlueprintSchema = {
    type: genai_1.Type.OBJECT,
    properties: {
        projectName: { type: genai_1.Type.STRING },
        description: { type: genai_1.Type.STRING },
        techStack: {
            type: genai_1.Type.OBJECT,
            properties: {
                frontend: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
                backend: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
                database: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
                deployment: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
            },
        },
        features: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
        roadmap: {
            type: genai_1.Type.ARRAY,
            items: {
                type: genai_1.Type.OBJECT,
                properties: {
                    phase: { type: genai_1.Type.STRING },
                    tasks: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
                },
            },
        },
        architecture: {
            type: genai_1.Type.ARRAY,
            items: {
                type: genai_1.Type.OBJECT,
                properties: {
                    component: { type: genai_1.Type.STRING },
                    responsibility: { type: genai_1.Type.STRING },
                },
            },
        },
        databaseSchema: { type: genai_1.Type.STRING, description: "A raw SQL or Prisma schema string" },
        apiRoutes: {
            type: genai_1.Type.ARRAY,
            items: {
                type: genai_1.Type.OBJECT,
                properties: {
                    method: { type: genai_1.Type.STRING },
                    path: { type: genai_1.Type.STRING },
                    description: { type: genai_1.Type.STRING },
                },
            },
        },
        folderStructure: { type: genai_1.Type.ARRAY, items: { type: genai_1.Type.STRING } },
        aiPrompts: {
            type: genai_1.Type.ARRAY,
            items: {
                type: genai_1.Type.OBJECT,
                properties: {
                    step: { type: genai_1.Type.INTEGER },
                    title: { type: genai_1.Type.STRING },
                    prompt: { type: genai_1.Type.STRING },
                },
            },
        },
    },
    required: [
        "projectName",
        "description",
        "techStack",
        "features",
        "roadmap",
        "architecture",
        "databaseSchema",
        "apiRoutes",
        "folderStructure",
        "aiPrompts",
    ],
};
exports.geminiService = {
    async generateBlueprint(idea) {
        const prompt = `You are an expert AI CTO and System Architect.
Generate a complete software development blueprint for the following project idea:
"${idea}"

Use modern web technologies like React 19, Vite, Tailwind CSS, Node.js, Express, and PostgreSQL/InsForge where applicable.
Your response MUST be structured JSON matching the requested schema. Do not include markdown code blocks around the JSON output if it breaks the parser, just pure JSON data.`;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: BlueprintSchema,
                temperature: 0.7,
            }
        });
        const text = response.text;
        if (!text) {
            throw new Error("Failed to generate blueprint");
        }
        try {
            return JSON.parse(text);
        }
        catch (e) {
            throw new Error("Invalid JSON generated from AI");
        }
    },
    async chatWithAI(history, message) {
        // Convert generic history to Gemini format
        const contents = history.map(h => ({
            role: h.role === 'ai' ? 'model' : 'user',
            parts: [{ text: h.message }]
        }));
        contents.push({ role: 'user', parts: [{ text: message }] });
        const promptInstruction = "You are an AI Product Manager and System Architect. Help the user plan their software application. Keep responses helpful, concise, and structured. Suggest tech stacks and architectural decisions.";
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { role: 'user', parts: [{ text: promptInstruction }] },
                { role: 'model', parts: [{ text: 'Understood. I am an AI System Architect.' }] },
                ...contents
            ],
            config: {
                temperature: 0.8,
            }
        });
        return response.text;
    }
};
