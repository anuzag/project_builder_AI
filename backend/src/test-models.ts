import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function listModels() {
  try {
    const response = await ai.models.list();
    for await (const model of response) {
      if (model.name.includes('gemini')) {
        console.log(model.name);
      }
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

listModels();
