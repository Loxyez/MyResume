"use client"

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Star, ChevronDown, ChevronUp, Code, Database, Brain, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { portfolioData } from '@/data/portfolio'

export function Projects() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [expandedProject, setExpandedProject] = useState<string | null>(null)
  const [showAllProjects, setShowAllProjects] = useState(false)

  const featuredProjects = portfolioData.projects.filter(p => p.featured)
  const otherProjects = portfolioData.projects.filter(p => !p.featured)
  const displayedProjects = showAllProjects 
    ? portfolioData.projects 
    : featuredProjects

  const toggleProject = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId)
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-ai font-bold mb-4 tracking-wider">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in AI/ML, cloud infrastructure, and full-stack development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-ai-cyan/30 transition-all duration-300 overflow-hidden">
                {/* Project Image/Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-ai-cyan/10 via-ai-violet/10 to-ai-magenta/10 overflow-hidden">
                  {/* Animated gradient background */}
                  <motion.div
                    className="absolute inset-0 bg-neural-gradient opacity-20"
                    animate={{ 
                      background: [
                        'linear-gradient(45deg, rgba(0,212,255,0.1) 0%, rgba(139,92,246,0.1) 100%)',
                        'linear-gradient(45deg, rgba(139,92,246,0.1) 0%, rgba(236,72,153,0.1) 100%)',
                        'linear-gradient(45deg, rgba(236,72,153,0.1) 0%, rgba(0,212,255,0.1) 100%)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
                  />
                  
                  {/* Project icon and title overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <motion.div
                        className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {project.tags.includes('NLP') || project.tags.includes('Generative AI') ? (
                          <Brain className="h-8 w-8 text-ai-cyan" />
                        ) : project.tags.includes('Cloud Infra') ? (
                          <Cloud className="h-8 w-8 text-ai-violet" />
                        ) : project.tags.includes('Big Data') ? (
                          <Database className="h-8 w-8 text-ai-magenta" />
                        ) : (
                          <Code className="h-8 w-8 text-ai-lime" />
                        )}
                      </motion.div>
                      <div className="text-sm font-mono font-semibold text-white/90 mb-1">
                        {project.title}
                      </div>
                      <div className="text-xs text-white/60 font-mono">
                        {project.tags[0]}
                      </div>
                    </div>
                  </div>
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-ai-cyan/20 backdrop-blur-sm rounded-full text-xs font-mono text-ai-cyan border border-ai-cyan/30">
                      <Star className="h-3 w-3" />
                      Featured
                    </div>
                  )}
                  
                  {/* Tech Stack Overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-background/80 backdrop-blur-sm text-xs rounded-md font-mono border border-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-background/80 backdrop-blur-sm text-xs rounded-md font-mono border border-border/50 text-muted-foreground">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="font-mono group-hover:text-ai-cyan transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-muted/50 text-xs rounded-full font-mono text-ai-cyan"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 border-t border-border/50 pt-4"
                      >
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.longDescription}
                        </p>
                        
                        <div className="space-y-2">
                          <h5 className="text-sm font-semibold">Technologies Used:</h5>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 bg-muted/30 text-xs rounded-md font-mono"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-ai-cyan"
                          onClick={() => window.open(project.github, '_blank')}
                        >
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </Button>
                      )}
                      {project.demo && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-muted-foreground hover:text-ai-cyan"
                          onClick={() => window.open(project.demo, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Demo
                        </Button>
                      )}
                    </div>
                    
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-muted-foreground hover:text-ai-cyan"
                      onClick={() => toggleProject(project.id)}
                    >
                      {expandedProject === project.id ? (
                        <>
                          <ChevronUp className="h-4 w-4 mr-1" />
                          Less
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4 mr-1" />
                          More
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Show More/Less Button */}
        {otherProjects.length > 0 && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="border-ai-cyan/30 text-ai-cyan hover:bg-ai-cyan/10"
              onClick={() => setShowAllProjects(!showAllProjects)}
            >
              {showAllProjects ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-2" />
                  Show Less Projects
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-2" />
                  Show All Projects ({otherProjects.length} more)
                </>
              )}
            </Button>
          </motion.div>
        )}

        {/* GitHub CTA */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-muted-foreground mb-4">
            Interested in seeing more of my work?
          </p>
          <Button
            variant="ai"
            size="lg"
            onClick={() => window.open(portfolioData.personal.github, '_blank')}
          >
            <Github className="h-4 w-4 mr-2" />
            View All Repositories
          </Button>
        </motion.div>
      </div>
    </section>
  )
}