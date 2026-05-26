import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bot, User } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ChatMessage } from '@/store/chatStore'
import { useChatStore } from '@/store/chatStore'
import { WorkspaceTabs } from '@/features/workspace/components/WorkspaceTabs'

interface ChatBubbleProps {
  message: ChatMessage
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user'
  const { addMessage, subscriptionPreference, setSubscriptionPreference, messages } = useChatStore()
  
  const isLastMessage = messages[messages.length - 1]?.id === message.id
  const showOptions = !isUser && isLastMessage && subscriptionPreference === null && 
    (message.content.toLowerCase().includes('subscription') || message.content.toLowerCase().includes('preferred platforms'));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <Avatar className="w-8 h-8 border border-slate-200 bg-background shadow-sm">
          <AvatarFallback><Bot className="w-4 h-4 text-slate-600" /></AvatarFallback>
        </Avatar>
      )}
      
      <div className={`px-4 py-3 rounded-2xl ${message.type === 'blueprint' ? 'w-full max-w-[100%]' : 'max-w-[80%]'} ${
        isUser 
          ? 'bg-primary text-primary-foreground rounded-tr-sm shadow-md shadow-primary/20' 
          : 'bg-white/60 backdrop-blur-md border border-slate-200/60 rounded-tl-sm text-slate-800'
      }`}>
        {message.type === 'blueprint' && message.blueprintData ? (
          <div className="mt-2">
            <div className="mb-4 text-sm font-semibold flex items-center gap-2 text-purple-600">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Blueprint Generated
            </div>
            <div className="h-[600px] overflow-hidden rounded-xl border border-slate-200 bg-white">
              <WorkspaceTabs blueprint={message.blueprintData} />
            </div>
          </div>
        ) : (
          <div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            {showOptions && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  onClick={() => {
                    setSubscriptionPreference('free')
                    addMessage("we don't have subscriptions, please optimize for 100% free tiers")
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-200 border border-emerald-500 cursor-pointer"
                >
                  Optimize for 100% Free Tiers
                </button>
                <button
                  onClick={() => {
                    setSubscriptionPreference('paid')
                    addMessage("we have active subscriptions, optimize for premium tiers")
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-[0_0_15px_rgba(147,51,234,0.3)] transition-all duration-200 border border-purple-500 cursor-pointer"
                >
                  Optimize for Paid Tiers
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      
      {isUser && (
        <Avatar className="w-8 h-8 border border-slate-200 bg-background shadow-sm">
          <AvatarFallback><User className="w-4 h-4 text-slate-600" /></AvatarFallback>
        </Avatar>
      )}
    </motion.div>
  )
}

export function ChatGeneratingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-4 justify-start"
    >
      <Avatar className="w-8 h-8 border border-slate-200 bg-background shadow-sm">
        <AvatarFallback><Bot className="w-4 h-4 text-slate-600" /></AvatarFallback>
      </Avatar>
      <div className="px-4 py-4 rounded-2xl bg-white/60 backdrop-blur-md border border-slate-200/60 rounded-tl-sm flex items-center gap-2">
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150"></span>
        <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-300"></span>
      </div>
    </motion.div>
  )
}
