"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, MapPin, Send, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { portfolioData } from '@/data/portfolio'

export function Contact() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const socialLinks = [
    {
      name: 'Email',
      icon: Mail,
      href: `mailto:${portfolioData.personal.email}`,
      handle: portfolioData.personal.email,
      color: 'from-ai-cyan to-ai-cyan',
      description: 'Drop me a line'
    },
    {
      name: 'GitHub',
      icon: Github,
      href: portfolioData.personal.github,
      handle: '@Loxyez',
      color: 'from-gray-400 to-gray-600',
      description: 'Check out my code'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: portfolioData.personal.linkedin,
      handle: '@Chanatip Deemee',
      color: 'from-blue-400 to-blue-600',
      description: 'Connect professionally'
    },
    ...(portfolioData.personal.twitter ? [{
      name: 'Twitter',
      icon: Twitter,
      href: portfolioData.personal.twitter,
      handle: '@yourusername',
      color: 'from-sky-400 to-sky-600',
      description: 'Follow my thoughts'
    }] : [])
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50"
    >
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-ai font-bold mb-4 tracking-wider">
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, collaborating on interesting projects, 
            or just having a conversation about AI/ML and technology.
          </p>
        </motion.div>

        {/* Main Contact Card */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-card/30 backdrop-blur-sm border-border/50 overflow-hidden">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Contact Info */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-mono font-semibold">
                    Ready to start a <span className="text-ai-cyan">conversation</span>?
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    Whether you're looking to build an AI-powered application, need help with cloud architecture, 
                    or want to discuss the latest developments in machine learning, I'd love to hear from you.
                  </p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-ai-cyan" />
                    <span>{portfolioData.personal.location}</span>
                    <span className="text-ai-cyan">•</span>
                    <span>Open to remote work</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      size="lg"
                      variant="ai"
                      className="group"
                      onClick={() => window.open(`mailto:${portfolioData.personal.email}`, '_blank')}
                    >
                      <Send className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Email
                    </Button>
                    {/* <Button
                      size="lg"
                      variant="outline"
                      className="border-ai-cyan/30 text-ai-cyan hover:bg-ai-cyan/10"
                      onClick={() => {
                        // This would open a chat/contact form modal
                        alert('Chat feature coming soon!')
                      }}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Quick Chat
                    </Button> */}
                  </div>
                </div>

                {/* Contact Visual */}
                <div className="relative">
                  <motion.div
                    className="w-full h-64 rounded-lg bg-gradient-to-br from-ai-cyan/10 via-ai-violet/10 to-ai-magenta/10 border border-border/50 flex items-center justify-center relative overflow-hidden"
                    animate={{
                      background: [
                        'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(139,92,246,0.1) 50%, rgba(236,72,153,0.1) 100%)',
                        'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(236,72,153,0.1) 50%, rgba(0,212,255,0.1) 100%)',
                        'linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(0,212,255,0.1) 50%, rgba(139,92,246,0.1) 100%)',
                      ]
                    }}
                    transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
                  >
                    {/* Floating Icons */}
                    <motion.div
                      className="absolute top-8 left-8"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                    >
                      <Mail className="h-6 w-6 text-ai-cyan" />
                    </motion.div>
                    <motion.div
                      className="absolute top-12 right-12"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                    >
                      <Github className="h-5 w-5 text-ai-violet" />
                    </motion.div>
                    <motion.div
                      className="absolute bottom-16 left-12"
                      animate={{ y: [0, -12, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
                    >
                      <Linkedin className="h-5 w-5 text-ai-magenta" />
                    </motion.div>
                    
                    {/* Central Message */}
                    <div className="text-center">
                      <motion.div
                        className="text-4xl mb-2"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        👋
                      </motion.div>
                      <p className="text-sm text-muted-foreground font-mono">
                        Ready to connect?
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Social Links Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {socialLinks.map((social, index) => (
            <motion.div
              key={social.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            >
              <Card 
                className="bg-card/30 backdrop-blur-sm border-border/50 hover:border-ai-cyan/30 transition-all duration-300 cursor-pointer group h-full"
                onClick={() => window.open(social.href, '_blank')}
              >
                <CardContent className="p-6 text-center">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="h-5 w-5 text-white" />
                  </motion.div>
                  
                  <h4 className="font-mono font-semibold mb-1 group-hover:text-ai-cyan transition-colors">
                    {social.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    {social.description}
                  </p>
                  <p className="text-xs font-mono text-ai-cyan">
                    {social.handle}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-sm text-muted-foreground mb-4">
            Built with Next.js, TailwindCSS, and lots of ☕
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            © 2025 {portfolioData.personal.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  )
}