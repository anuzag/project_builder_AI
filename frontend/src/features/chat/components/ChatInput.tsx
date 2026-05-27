import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send, Zap } from 'lucide-react'
import { useChatStore } from '@/store/chatStore'
import { useBlueprintStore } from '@/store/blueprintStore'

export function ChatInput() {
  const [input, setInput] = useState('')
  const { messages, addMessage, isTyping, addBlueprintMessage, addUserMessageWithoutAI, addAiMessageLocally, subscriptionPreference } = useChatStore()
  const { generateBlueprint, isGenerating, currentBlueprint } = useBlueprintStore()

  const handleSend = async () => {
    if (!input.trim() || isTyping || isGenerating) return
    const userMsg = input.trim()
    setInput('')
    await addMessage(userMsg)
  }

  const handleGenerateBlueprint = async () => {
    if (isTyping || isGenerating) return
    const idea = input.trim() || messages.find(m => m.role === 'user')?.content || ''
    if (!idea) return
    
    setInput('')
    
    // Add user message to chat history WITHOUT triggering standard AI response
    addUserMessageWithoutAI(input.trim() ? `Generate a system blueprint for: ${idea}` : `Generating system blueprint for: "${idea}"`)
    
    try {
      await generateBlueprint(idea, "AI Project", subscriptionPreference || "free")
      
      // Get the newly generated blueprint from the store and append to chat
      const blueprint = useBlueprintStore.getState().currentBlueprint
      if (blueprint) {
        addBlueprintMessage(blueprint)
      }
    } catch (error: any) {
      console.error("Failed to generate blueprint", error)
      const errorMsg = error.response?.data?.error || error.message || "An unexpected rate limit or connection error occurred."
      addAiMessageLocally(`⚠️ **Failed to generate system blueprint**: ${errorMsg}\n\nThis usually happens when the Gemini API is under extremely high load or daily free-tier request limits have been hit. Please wait a few seconds and try clicking **Generate Blueprint** again.`)
    }
  }

  const disabled = isTyping || isGenerating
  const hasUserMessage = messages.some(m => m.role === 'user')
  const canGenerate = (input.trim().length > 0 || hasUserMessage) && !disabled

  return (
    <div className="p-4 border-t border-slate-200/60 bg-slate-50/50 backdrop-blur-md z-10 flex flex-col gap-2">
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="relative flex items-center max-w-5xl mx-auto w-full gap-2"
      >
        <Input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your SaaS idea or chat with the architect..." 
          className="flex-1 bg-white/80 backdrop-blur-sm border-slate-200 h-14 rounded-xl focus-visible:ring-primary/50 text-base shadow-sm"
          disabled={disabled}
        />
        <Button 
          type="button" 
          onClick={handleGenerateBlueprint}
          className="h-14 px-6 rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)] cursor-pointer"
          disabled={!canGenerate}
        >
          <Zap className="w-4 h-4 mr-2" />
          Generate Blueprint
        </Button>
        <Button 
          type="submit" 
          size="icon" 
          className="h-14 w-14 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(var(--primary),0.4)] cursor-pointer"
          disabled={!input.trim() || disabled}
        >
          <Send className="w-5 h-5" />
        </Button>
      </form>
      {(isTyping || isGenerating) && (
        <div className="max-w-5xl mx-auto w-full text-xs text-slate-500 animate-pulse">
          {isGenerating ? 'AI is architecting your blueprint...' : 'AI is typing...'}
        </div>
      )}
    </div>
  )
}
