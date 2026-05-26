import { create } from 'zustand'
import { api } from '@/lib/api'

import type { BlueprintData } from './blueprintStore'

export interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  content: string
  timestamp: Date
  type?: 'text' | 'blueprint'
  blueprintData?: BlueprintData
}

interface ChatState {
  messages: ChatMessage[]
  isTyping: boolean
  subscriptionPreference: 'free' | 'paid' | null
  addMessage: (content: string, projectId?: string) => Promise<void>
  addUserMessageWithoutAI: (content: string) => void
  addAiMessageLocally: (content: string) => void
  addBlueprintMessage: (blueprintData: BlueprintData) => void
  setSubscriptionPreference: (preference: 'free' | 'paid' | null) => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: '1',
      role: 'ai',
      content: 'Hello! I am your AI Architect. What are we building today?',
      timestamp: new Date(),
    },
  ],
  isTyping: false,
  subscriptionPreference: null,
  setSubscriptionPreference: (preference) => set({ subscriptionPreference: preference }),
  addMessage: async (content: string, projectId?: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    
    set((state) => ({
      messages: [...state.messages, userMsg],
      isTyping: true,
    }))

    try {
      const history = get().messages.map(m => ({ role: m.role, message: m.content }))
      const { data } = await api.post('/chat', { message: content, history, projectId })
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: data.reply,
        timestamp: new Date(),
      }
      
      set((state) => ({
        messages: [...state.messages, aiMsg],
        isTyping: false,
      }))
    } catch (error) {
      console.error("Chat API Error:", error);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: 'I encountered an error connecting to the AI brain. Please try again.',
        timestamp: new Date(),
      }
      set((state) => ({
        messages: [...state.messages, aiMsg],
        isTyping: false,
      }))
    }
  },
  addBlueprintMessage: (blueprintData: BlueprintData) => {
    const aiMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'ai',
      content: '',
      timestamp: new Date(),
      type: 'blueprint',
      blueprintData,
    }
    set((state) => ({
      messages: [...state.messages, aiMsg],
    }))
  },
  addUserMessageWithoutAI: (content: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    set((state) => ({
      messages: [...state.messages, userMsg],
    }))
  },
  addAiMessageLocally: (content: string) => {
    const aiMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'ai',
      content,
      timestamp: new Date(),
    }
    set((state) => ({
      messages: [...state.messages, aiMsg],
    }))
  },
}))
