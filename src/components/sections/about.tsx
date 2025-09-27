"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Building, Calendar, MapPin } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-background/50"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-ai font-bold mb-4 tracking-wider">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey through the intersection of artificial intelligence and software engineering
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
              Graduated with a Bachelor's degree in Computer Science from Mahidol University, I currently contribute to enhancing financial technology platforms as a Software Developer at LSEG. My work focuses on delivering full-stack solutions, optimizing performance, and driving cloud migration and automation initiatives.
              </p>
              <p className="text-muted-foreground leading-relaxed">
              With a background that includes data science and machine learning engineering roles, I leverage skills in cloud infrastructure, software development, and automation to create efficient, reliable systems. Passionate about bridging the gap between engineering and intelligent data systems, I aim to support innovation and scalability in dynamic environments.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-ai-cyan/20">
                <div className="text-2xl font-mono font-bold text-ai-cyan mb-1">30+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-ai-violet/20">
                <div className="text-2xl font-mono font-bold text-ai-violet mb-1">2</div>
                <div className="text-sm text-muted-foreground">Research Published</div>
              </div>
            </div>
          </motion.div>

          {/* Neural Network Timeline */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-mono font-semibold mb-8 text-center">
              Career <span className="text-ai-cyan">Neural Network</span>
            </h3>
            
            <div className="relative">
              {/* Central vertical line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-ai-cyan via-ai-violet to-ai-magenta opacity-50"></div>
              
              {portfolioData.experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                >
                  {/* Neural Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-ai-cyan rounded-full border-4 border-background shadow-[0_0_10px_rgba(0,212,255,0.5)] z-10">
                    <motion.div
                      className="w-full h-full bg-ai-cyan rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </div>
                  
                  {/* Experience Card */}
                  <div
                    className={`w-5/12 ${
                      index % 2 === 0 ? 'mr-auto pr-8' : 'ml-auto pl-8'
                    }`}
                  >
                    <motion.div
                      className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                      whileHover={{ scale: 1.02, borderColor: 'rgba(0, 212, 255, 0.3)' }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Building className="h-4 w-4 text-ai-cyan" />
                        <h4 className="font-semibold text-sm text-ai-cyan">
                          {exp.company}
                        </h4>
                      </div>
                      
                      <h5 className="font-mono font-semibold mb-2 group-hover:text-ai-cyan transition-colors">
                        {exp.role}
                      </h5>
                      
                      <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{exp.duration}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {exp.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-muted/50 text-xs rounded-md font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                        {exp.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-muted/50 text-xs rounded-md font-mono text-muted-foreground">
                            +{exp.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Connection Lines */}
                  <div
                    className={`absolute top-1/2 w-8 h-px bg-gradient-to-r from-ai-cyan to-transparent opacity-50 ${
                      index % 2 === 0 
                        ? 'left-1/2 ml-2' 
                        : 'right-1/2 mr-2 rotate-180'
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Location and Contact Info */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
            <MapPin className="h-4 w-4 text-ai-cyan" />
            <span>{portfolioData.personal.location}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Open to remote opportunities and interesting collaborations
          </p>
        </motion.div>
      </div>
    </section>
  )
}