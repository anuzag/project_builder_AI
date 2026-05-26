import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { useEffect, useRef } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sparkles } from 'lucide-react'
import { useChatStore } from '@/store/chatStore'
import { ChatBubble, ChatGeneratingIndicator } from '@/features/chat/components/ChatBubble'
import { ChatInput } from '@/features/chat/components/ChatInput'

export const Route = createFileRoute('/chat')({
  component: Chat,
})

function Chat() {
  const { messages, isTyping } = useChatStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current
      // A small timeout ensures DOM has painted the new message before scrolling
      setTimeout(() => {
        scrollElement.scrollTop = scrollElement.scrollHeight
      }, 50)
    }
  }, [messages, isTyping])

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col rounded-2xl border border-slate-200/60 bg-white/40 backdrop-blur-xl shadow-xl overflow-hidden relative z-10">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-200/60 flex items-center gap-3 bg-white/60 backdrop-blur-md z-10">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shadow-sm">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold tracking-tight text-slate-900">Idea Generator</h2>
            <p className="text-xs text-slate-500">BuildFlow AI is ready to assist</p>
          </div>
        </div>
        
        {/* Chat Area */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6 max-w-5xl mx-auto pb-4" ref={scrollRef}>
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {isTyping && <ChatGeneratingIndicator />}
          </div>
        </ScrollArea>
        
        {/* Input Area */}
        <ChatInput />
      </div>
    </AppLayout>
  )
}
