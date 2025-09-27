"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
}

const sampleMessages: Message[] = [
  {
    id: '1',
    type: 'bot',
    content: "Hi! I'm an AI assistant trained on this portfolio. I can answer questions about the owner's experience, projects, and skills. What would you like to know?",
    timestamp: new Date()
  }
]

export function ChatbotPlaceholder() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(sampleMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "This is a placeholder response! In a real implementation, I would be connected to an AI model trained on the portfolio data and could provide detailed answers about projects, experience, and technical expertise.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-40"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
      >
        <Button
          size="lg"
          className="rounded-full w-14 h-14 bg-gradient-to-r from-ai-cyan to-ai-violet hover:from-ai-cyan/90 hover:to-ai-violet/90 shadow-lg hover:shadow-xl transition-all duration-300 group"
          onClick={() => setIsOpen(!isOpen)}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6 text-black" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageCircle className="h-6 w-6 text-black" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-ai-magenta rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-30 w-80 h-96"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="h-full bg-background/95 backdrop-blur-md border-border/50 shadow-2xl flex flex-col">
              {/* Header */}
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-ai-cyan to-ai-violet flex items-center justify-center">
                    <Bot className="h-4 w-4 text-black" />
                  </div>
                  <div>
                    <div className="font-mono">AI Assistant</div>
                    <div className="text-xs text-muted-foreground font-normal">
                      Trained on portfolio data
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <motion.div
                      className="w-2 h-2 rounded-full bg-ai-lime"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-xs text-muted-foreground">Online</span>
                  </div>
                </CardTitle>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4 pt-0 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {message.type === 'bot' && (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-ai-cyan to-ai-violet flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="h-3 w-3 text-black" />
                      </div>
                    )}
                    
                    <div
                      className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
                        message.type === 'user'
                          ? 'bg-ai-cyan/20 text-foreground ml-auto'
                          : 'bg-muted/50 text-foreground'
                      }`}
                    >
                      {message.content}
                    </div>

                    {message.type === 'user' && (
                      <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="h-3 w-3" />
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      className="flex gap-2 justify-start"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-ai-cyan to-ai-violet flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="h-3 w-3 text-black" />
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <motion.div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-ai-cyan rounded-full"
                              animate={{ opacity: [0.4, 1, 0.4] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2
                              }}
                            />
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>

              {/* Input */}
              <div className="p-4 border-t border-border/50">
                <div className="flex gap-2">
                  <input
                    className="flex-1 bg-muted/30 border border-border/50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ai-cyan/50 focus:border-ai-cyan/50"
                    placeholder="Ask about experience, projects, skills..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isTyping}
                  />
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-ai-cyan to-ai-violet hover:from-ai-cyan/90 hover:to-ai-violet/90 text-black"
                    onClick={handleSendMessage}
                    disabled={isTyping || !inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Disclaimer */}
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  <Sparkles className="h-3 w-3 inline mr-1" />
                  AI Assistant Placeholder - Coming Soon!
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}