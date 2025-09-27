"use client"

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { portfolioData } from '@/data/portfolio'

const categoryColors = {
  ML: '#00d4ff',
  Cloud: '#8b5cf6',
  Data: '#ec4899',
  Frontend: '#84cc16',
  Backend: '#f59e0b'
}

export function Skills() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', ...Object.keys(categoryColors)]
  
  const skillsByCategory = portfolioData.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof portfolioData.skills>)

  // Prepare radar chart data
  const radarData = Object.keys(skillsByCategory).map(category => ({
    category,
    score: Math.round(
      skillsByCategory[category].reduce((sum, skill) => sum + skill.level, 0) / 
      skillsByCategory[category].length
    ),
    color: categoryColors[category as keyof typeof categoryColors]
  }))

  const filteredSkills = selectedCategory === 'All' 
    ? portfolioData.skills 
    : portfolioData.skills.filter(skill => skill.category === selectedCategory)

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background/50 to-background"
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
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My expertise across different domains of software engineering and AI/ML
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 p-6">
              <CardHeader className="text-center pb-2">
                <CardTitle className="font-mono">Skills Radar</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid 
                        stroke="rgba(0, 212, 255, 0.2)" 
                        strokeWidth={1}
                      />
                      <PolarAngleAxis 
                        dataKey="category" 
                        tick={{ 
                          fill: 'rgba(255, 255, 255, 0.7)', 
                          fontSize: 12,
                          fontFamily: 'monospace'
                        }}
                      />
                      <PolarRadiusAxis 
                        angle={90}
                        domain={[0, 100]}
                        tick={{
                          fill: 'rgba(255, 255, 255, 0.5)',
                          fontSize: 10
                        }}
                      />
                      <Radar
                        name="Skills"
                        dataKey="score"
                        stroke="#00d4ff"
                        fill="rgba(0, 212, 255, 0.1)"
                        strokeWidth={2}
                        dot={{ fill: '#00d4ff', strokeWidth: 2, r: 4 }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {Object.entries(categoryColors).map(([category, color]) => (
                    <div key={category} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-sm font-mono">{category}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "ai" : "outline"}
                  className={`font-mono ${
                    selectedCategory === category 
                      ? "" 
                      : "border-ai-cyan/30 text-ai-cyan hover:bg-ai-cyan/10"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Skills Grid */}
            <div className="space-y-4">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: categoryColors[skill.category] }}
                      />
                      <span className="font-mono font-medium group-hover:text-ai-cyan transition-colors">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ 
                        background: `linear-gradient(90deg, ${categoryColors[skill.category]}, ${categoryColors[skill.category]}80)`
                      }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.8 + index * 0.05 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skill Summary Stats */}
            <motion.div
              className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-border/50"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="text-center p-4 rounded-lg bg-ai-cyan/5 border border-ai-cyan/20">
                <div className="text-2xl font-mono font-bold text-ai-cyan mb-1">
                  {portfolioData.skills.length}
                </div>
                <div className="text-sm text-muted-foreground">Technical Skills</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-ai-violet/5 border border-ai-violet/20">
                <div className="text-2xl font-mono font-bold text-ai-violet mb-1">
                  {Object.keys(categoryColors).length}
                </div>
                <div className="text-sm text-muted-foreground">Specializations</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Certifications/Learning */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <h3 className="text-xl font-mono font-semibold mb-4">
            Continuous <span className="text-ai-cyan">Learning</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I believe in continuous learning and staying updated with the latest developments 
            in AI/ML, cloud technologies, and software engineering practices. Currently exploring 
            advanced topics in LLMs, distributed systems, and edge computing.
          </p>
        </motion.div>
      </div>
    </section>
  )
}