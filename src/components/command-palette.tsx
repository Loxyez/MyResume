"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Command, Search, Home, User, Briefcase, Brain, BookOpen, Mail, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CommandItem {
  id: string
  title: string
  subtitle?: string
  icon: React.ReactNode
  action: () => void
  category: 'Navigation' | 'Actions' | 'Social'
}

const commands: CommandItem[] = [
  {
    id: 'home',
    title: 'Home',
    subtitle: 'Go to top of the page',
    icon: <Home className="h-4 w-4" />,
    action: () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'about',
    title: 'About',
    subtitle: 'Learn more about me',
    icon: <User className="h-4 w-4" />,
    action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'View my work',
    icon: <Briefcase className="h-4 w-4" />,
    action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'skills',
    title: 'Skills',
    subtitle: 'Technical expertise',
    icon: <Brain className="h-4 w-4" />,
    action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'blog',
    title: 'Blog',
    subtitle: 'Read my articles',
    icon: <BookOpen className="h-4 w-4" />,
    action: () => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'blog-page',
    title: 'All Articles',
    subtitle: 'Browse full blog',
    icon: <BookOpen className="h-4 w-4" />,
    action: () => window.location.href = '/blog',
    category: 'Navigation'
  },
  {
    id: 'contact',
    title: 'Contact',
    subtitle: 'Get in touch',
    icon: <Mail className="h-4 w-4" />,
    action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
    category: 'Navigation'
  },
  {
    id: 'github',
    title: 'GitHub',
    subtitle: 'View my repositories',
    icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
    </svg>,
    action: () => window.open('https://github.com/Loxyez', '_blank'),
    category: 'Social'
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    subtitle: 'Connect with me',
    icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
    </svg>,
    action: () => window.open('https://github.com/Loxyez/Atlanta-OSS', '_blank'),
    category: 'Social'
  },
  {
    id: 'email',
    title: 'Send Email',
    subtitle: 'Chanatip.deemee@gmail.com',
    icon: <Mail className="h-4 w-4" />,
    action: () => window.open('mailto:Chanatip.deemee@gmail.com', '_blank'),
    category: 'Actions'
  },
]

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filteredCommands = commands.filter(command =>
    command.title.toLowerCase().includes(query.toLowerCase()) ||
    command.subtitle?.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      
      if (e.key === 'Escape') {
        setIsOpen(false)
        setQuery('')
        setSelectedIndex(0)
      }
      
      if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          setSelectedIndex(prev => 
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          )
        }
        
        if (e.key === 'ArrowUp') {
          e.preventDefault()
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          )
        }
        
        if (e.key === 'Enter') {
          e.preventDefault()
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action()
            setIsOpen(false)
            setQuery('')
            setSelectedIndex(0)
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredCommands, selectedIndex])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const executeCommand = (command: CommandItem) => {
    command.action()
    setIsOpen(false)
    setQuery('')
    setSelectedIndex(0)
  }

  const groupedCommands = filteredCommands.reduce((acc, command) => {
    if (!acc[command.category]) {
      acc[command.category] = []
    }
    acc[command.category].push(command)
    return acc
  }, {} as Record<string, CommandItem[]>)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            className="fixed left-1/2 top-1/4 -translate-x-1/2 w-full max-w-lg bg-background border border-border rounded-lg shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                className="flex-1 bg-transparent outline-none text-sm"
                placeholder="Type a command or search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>

            {/* Commands */}
            <div className="max-h-80 overflow-y-auto p-2">
              {Object.keys(groupedCommands).length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No commands found
                </div>
              ) : (
                Object.entries(groupedCommands).map(([category, categoryCommands]) => (
                  <div key={category} className="mb-2">
                    <div className="px-2 py-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {category}
                    </div>
                    {categoryCommands.map((command, index) => {
                      const globalIndex = filteredCommands.indexOf(command)
                      return (
                        <motion.button
                          key={command.id}
                          className={`w-full flex items-center gap-3 px-3 py-2 text-left text-sm rounded-md transition-colors ${
                            selectedIndex === globalIndex
                              ? 'bg-ai-cyan/10 text-ai-cyan'
                              : 'hover:bg-muted/50'
                          }`}
                          onClick={() => executeCommand(command)}
                          whileHover={{ x: 2 }}
                        >
                          <div className={`${
                            selectedIndex === globalIndex ? 'text-ai-cyan' : 'text-muted-foreground'
                          }`}>
                            {command.icon}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{command.title}</div>
                            {command.subtitle && (
                              <div className="text-xs text-muted-foreground">
                                {command.subtitle}
                              </div>
                            )}
                          </div>
                          {selectedIndex === globalIndex && (
                            <div className="text-xs text-muted-foreground">↵</div>
                          )}
                        </motion.button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-muted/30 text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-xs">↑↓</kbd>
                  <span>navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-xs">↵</kbd>
                  <span>select</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-background border border-border rounded text-xs">esc</kbd>
                <span>close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}