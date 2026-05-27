import { GoogleGenAI, Type, Schema } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Robust call wrapper with retry logic and multi-model fallback chain for absolute uptime
async function callGeminiWithRetry(params: any, retries = 3, delay = 1000) {
  const modelChain = ['gemini-2.5-flash', 'gemini-3.5-flash', 'gemini-2.0-flash-lite', 'gemini-flash-latest'];
  
  let currentModelIndex = modelChain.indexOf(params.model);
  if (currentModelIndex === -1) currentModelIndex = 0;
  
  const modelsToTry = modelChain.slice(currentModelIndex);
  if (modelsToTry.length === 0) modelsToTry.push(params.model);

  let lastError: any = null;

  for (const model of modelsToTry) {
    const currentParams = { ...params, model };
    
    for (let i = 0; i < retries; i++) {
      try {
        console.log(`Sending request to Gemini model: ${model} (attempt ${i + 1}/${retries})...`);
        const result = await ai.models.generateContent(currentParams);
        console.log(`Successfully completed request with model: ${model}`);
        return result;
      } catch (error: any) {
        lastError = error;
        
        const errorMsg = error.message || (typeof error === 'object' ? JSON.stringify(error) : String(error));
        const isRateLimitOrUnavailable = 
          error.status === 429 || 
          error.status === 503 || 
          errorMsg.includes('503') || 
          errorMsg.includes('429') || 
          errorMsg.includes('demand') ||
          errorMsg.includes('quota') ||
          errorMsg.includes('UNAVAILABLE') ||
          errorMsg.includes('RESOURCE_EXHAUSTED');
        
        if (isRateLimitOrUnavailable && i < retries - 1) {
          let waitTime = delay;
          
          // If it is a 429 rate limit or quota error, let's look for recommended retry delay
          if (error.status === 429 || errorMsg.includes('429') || errorMsg.includes('quota') || errorMsg.includes('RESOURCE_EXHAUSTED')) {
            const match = errorMsg.match(/Please retry in (\d+(\.\d+)?)/i);
            if (match) {
              waitTime = Math.ceil(parseFloat(match[1]) + 2) * 1000;
              console.warn(`Gemini Rate Limit (429) hit. Dynamic wait time detected: ${waitTime}ms. Sleeping...`);
            } else {
              waitTime = 15000; // Fallback to 15 seconds
              console.warn(`Gemini Rate Limit (429) hit. No wait time found, sleeping for fallback of ${waitTime}ms...`);
            }
          } else {
            console.warn(`Gemini Service Unavailable (503/Spike) hit. Retrying in ${waitTime}ms...`);
          }
          
          await new Promise(resolve => setTimeout(resolve, waitTime));
          delay *= 2; // exponential backoff fallback
          continue;
        }
        
        console.warn(`Model ${model} failed on attempt ${i + 1}: ${errorMsg}`);
        break; // break inner retry loop to try next model in fallback chain
      }
    }
  }

  throw lastError || new Error("All Gemini models in fallback chain failed");
}

const BlueprintSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    projectOverview: {
      type: Type.OBJECT,
      properties: {
        projectName: { type: Type.STRING },
        description: { type: Type.STRING },
        complexity: { type: Type.STRING },
        estimatedTimeline: { type: Type.STRING },
        estimatedBudget: { type: Type.STRING },
      },
      required: ["projectName", "description", "complexity", "estimatedTimeline", "estimatedBudget"],
    },
    techStack: {
      type: Type.OBJECT,
      properties: {
        frontend: { type: Type.ARRAY, items: { type: Type.STRING } },
        backend: { type: Type.ARRAY, items: { type: Type.STRING } },
        database: { type: Type.ARRAY, items: { type: Type.STRING } },
        deployment: { type: Type.ARRAY, items: { type: Type.STRING } },
        aiServices: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ["frontend", "backend", "database", "deployment"],
    },
    features: { type: Type.ARRAY, items: { type: Type.STRING } },
    roadmap: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          phase: { type: Type.STRING },
          duration: { type: Type.STRING },
          tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["phase", "duration", "tasks"],
      },
    },
    architecture: {
      type: Type.OBJECT,
      properties: {
        nodes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, description: "Must be 'custom'" },
              position: {
                type: Type.OBJECT,
                properties: { x: { type: Type.INTEGER }, y: { type: Type.INTEGER } },
                required: ["x", "y"]
              },
              data: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  tech: { type: Type.STRING },
                  category: { type: Type.STRING, description: "frontend, backend, database, auth, payment, cdn, ai, or api" }
                },
                required: ["label", "tech", "category"]
              }
            },
            required: ["id", "type", "position", "data"],
          }
        },
        edges: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              source: { type: Type.STRING },
              target: { type: Type.STRING },
              animated: { type: Type.BOOLEAN },
            },
            required: ["id", "source", "target", "animated"],
          }
        }
      },
      required: ["nodes", "edges"],
    },
    databaseSchema: { type: Type.STRING, description: "A detailed markdown document containing a beautiful visual Entity Relationship diagram in Mermaid.js syntax (\`erDiagram\`) mapping all tables and columns, followed by the raw Prisma or SQL schema code." },
    apiRoutes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          method: { type: Type.STRING },
          path: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ["method", "path", "description"],
      },
    },
    folderStructure: { type: Type.ARRAY, items: { type: Type.STRING } },
    systemDesign: { type: Type.STRING, description: "A detailed markdown document containing an intense system design covering architecture, scaling, security, and data flow." },
    promptPipeline: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          step: { type: Type.INTEGER },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          prompt: { type: Type.STRING },
        },
        required: ["step", "title", "description", "prompt"],
      },
    },
  },
  required: [
    "projectOverview",
    "techStack",
    "features",
    "roadmap",
    "architecture",
    "databaseSchema",
    "apiRoutes",
    "folderStructure",
    "systemDesign",
    "promptPipeline",
  ],
};

export const geminiService = {
  async generateBlueprint(idea: string, subscriptions?: string) {
    console.log('generateBlueprint starts with idea:', idea, 'subscriptions:', subscriptions);
    const isFree = !subscriptions || subscriptions.toLowerCase().includes("don't have") || subscriptions.toLowerCase().includes("free") || subscriptions.toLowerCase().includes("none");

    const prompt = `You are an expert AI CTO and System Architect.
Generate a highly detailed, comprehensive software development blueprint for the following project idea:
"${idea}"

${isFree ? `The customer does NOT have any active subscriptions. You MUST design the tech stack, hosting, database, and system architecture to be 100% FREE TIER (e.g., free tier of InsForge, Vercel, Neon, Render, free AI models like Gemini 2.5 Flash, etc.). Document explicitly in the System Design and tech stack how they can run and deploy this project completely for free.` : `The customer has these subscriptions/preferences: "${subscriptions}". Tailor and optimize the tech stack, AI engines, databases, and hosting around these resources.`}

Your blueprint must be exceptionally thorough:
- Tech Stack: Suggest specific, modern tools (e.g., React 19, Vite, Tailwind, Node.js, PostgreSQL/InsForge, specific AI APIs).
- Architecture: Provide at least 5-8 nodes (Frontend, API Gateway, Auth Service, Database, Storage, AI Services, CDN) and map out their connecting edges.
  - Node 'type' MUST be 'custom'.
  - Each Node MUST have 'data' with 'label', 'tech' and 'category'.
  - 'position' MUST have realistic 'x' and 'y' integer coordinates to visually map out a flowchart layout.
  - Edges MUST have 'animated: true'.
- Database Schema: Write a robust, detailed database schema documentation in markdown. This MUST contain:
  1. A visual Entity Relationship (ER) diagram in Mermaid.js syntax (\`erDiagram\`) illustrating all tables, primary/foreign keys, attributes, and relationships.
     - CRITICAL: Wrap all relationship labels in quotes (e.g. A ||--o{ B : "creates"). Ensure the diagram is valid Mermaid syntax.
     - CRITICAL: ONLY use valid Mermaid multiplicities (e.g. ||--||, ||--o|, ||--o{, ||--|{). NEVER use invalid multiplicities like 'o1' or 'o'.
     - CRITICAL: Ensure the code block is explicitly marked as \`\`\`mermaid.
  2. The production-ready raw Prisma or SQL schema block inside a code fence block.
- System Design: Write an "Intense System Design" document in markdown. This MUST be a deep dive into:
  1. High-Level Architectural Diagram: Draw a beautiful, valid high-level architecture diagram in Mermaid.js syntax (\`graph TD\` or \`flowchart LR\`) showing the User Interface, backend, storage, database, and the AI engine.
     - CRITICAL: You MUST wrap all node labels that contain spaces, parentheses, brackets, or special characters in double quotes (e.g., A["User Interface (React)"] instead of A[User Interface (React)]). Otherwise, it will cause a rendering syntax error. Avoid HTML tags in labels.
     - CRITICAL: Ensure the code block is explicitly marked as \`\`\`mermaid.
  2. Detailed Sequence Diagram: Draw a beautiful, valid Mermaid.js sequence diagram (\`sequenceDiagram\`) illustrating the step-by-step transaction/data flow for primary use cases (e.g., UI sending a request to the backend, the backend calling the AI engine, updating the database, and returning the result).
     - CRITICAL: Ensure all messages, arrows (e.g., ->, -->, ->>), and actor names are strictly valid Mermaid syntax. Double-quote any actor names or message texts that contain spaces, brackets, or parentheses.
     - CRITICAL: NEVER use actual newlines in \`Note over\` or \`Note right of\` blocks. If you need a newline in a note, use \`<br/>\`.
     - CRITICAL: Ensure the code block is explicitly marked as \`\`\`mermaid.
  3. Database Schema Specification: Explanatory details of the schema tables, fields, data types, relational constraints (primary/foreign keys), and indexes.
  4. REST API Specifications: Comprehensive tables detailing HTTP methods, paths, request headers/payload models, response structures, and API endpoints for communication.
  5. Caching, Scaling, and Bottlenecks: Explain horizontal scaling, Redis caching, message queues, and high availability.
  6. Security & Compliance Architecture: Row Level Security, data encryption, and authorization.
- API Routes: Define at least 5 core API endpoints.
- Prompt Pipeline: Define at least 4 detailed execution steps to build this project. Each step must be a ONE-STOP SOLUTION containing the exact, comprehensive prompt that can be copy-pasted directly into Cursor AI, Windsurf, or any AI editor to write the files and build the app step-by-step. Do not use placeholders; write full prompts.

Your response MUST be strictly structured JSON matching the requested schema.`;

    const response = await callGeminiWithRetry({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: BlueprintSchema,
        temperature: 0.7,
      }
    });

    const text = response?.text;
    if (!text) {
      throw new Error("Failed to generate blueprint");
    }

    try {
      return JSON.parse(text);
    } catch (e) {
      throw new Error("Invalid JSON generated from AI");
    }
  },

  async chatWithAI(history: {role: string, message: string}[], message: string) {
    const contents = history.map(h => ({
      role: h.role === 'ai' ? 'model' : 'user',
      parts: [{ text: h.message }]
    }));
    
    contents.push({ role: 'user', parts: [{ text: message }] });

    const promptInstruction = `You are an AI Product Manager and System Architect. Help the user plan their software application. Keep responses helpful, concise, and structured.
    
    CRITICAL RULE: On the very first user message describing their project idea, you MUST reply by acknowledging their idea briefly, and then asking: "Do you have any subscription apps or preferred platforms/tools (e.g. OpenAI API, Cursor, paid database tiers, etc.)? If not, just say 'we don't have' and I'll design a 100% free-tier plan."
    
    Once they tell you their subscriptions or state 'we don't have', explain briefly how you will optimize the system blueprint around their choice, and then guide them to click 'Generate Blueprint' to create the full plan. Keep your responses highly engaging and visually clean.`;
    
    const response = await callGeminiWithRetry({
      model: 'gemini-3.5-flash',
      contents: [
        { role: 'user', parts: [{ text: promptInstruction }] },
        { role: 'model', parts: [{ text: 'Understood. I am an AI System Architect and will follow this interactive subscription workflow.' }] },
        ...contents
      ],
      config: {
        temperature: 0.8,
      }
    });

    return response?.text;
  }
};
