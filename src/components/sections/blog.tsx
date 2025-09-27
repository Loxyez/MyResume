"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, ExternalLink, Tag } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { portfolioData } from '@/data/portfolio'

export function Blog() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="blog"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8"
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
            <span className="text-gradient">Research & Insights</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technical articles and insights from my work in AI/ML, cloud computing, and software engineering
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid gap-8">
          {portfolioData.blog.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-ai-cyan/30 transition-all duration-300 group">
                <CardHeader className="pb-4">
                  {/* Article Title */}
                  <CardTitle className="text-xl font-mono group-hover:text-ai-cyan transition-colors mb-3">
                    {post.title}
                  </CardTitle>
                  
                  {/* Article Metadata */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {post.readTime}
                    </div>
                  </div>

                  {/* Abstract */}
                  <div className="bg-muted/20 border-l-4 border-ai-cyan/50 pl-4 py-3 rounded-r-lg">
                    <h4 className="text-sm font-semibold text-ai-cyan mb-2 uppercase tracking-wide">
                      Abstract
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {post.abstract}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Keywords */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="h-4 w-4 text-ai-violet" />
                      <span className="text-sm font-semibold text-ai-violet uppercase tracking-wide">
                        Keywords
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.keywords.map((keyword) => (
                        <motion.span
                          key={keyword}
                          className="px-3 py-1 bg-ai-violet/10 border border-ai-violet/20 text-ai-violet rounded-full text-sm font-mono"
                          whileHover={{ scale: 1.05, backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
                        >
                          {keyword}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="text-sm text-muted-foreground font-mono">
                      Article #{String(index + 1).padStart(3, '0')}
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-ai-cyan hover:text-ai-cyan hover:bg-ai-cyan/10"
                      onClick={() => {
                        // Check if slug is a full URL or a local slug
                        if (post.slug.startsWith('http')) {
                          // External URL - open in new tab
                          window.open(post.slug, '_blank')
                        } else {
                          // Internal blog post - navigate to blog page
                          window.location.href = `/blog/${post.slug}`
                        }
                      }}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Read Full Article
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Publication Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="text-center p-6 rounded-lg bg-ai-cyan/5 border border-ai-cyan/20">
            <div className="text-3xl font-neural font-bold text-ai-cyan mb-2 tracking-widest">
              {portfolioData.blog.length}
            </div>
            <div className="text-sm text-muted-foreground font-neural tracking-wide">Technical Articles</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-ai-violet/5 border border-ai-violet/20">
            <div className="text-3xl font-neural font-bold text-ai-violet mb-2 tracking-widest">
              {portfolioData.blog.reduce((acc, post) => acc + post.keywords.length, 0)}
            </div>
            <div className="text-sm text-muted-foreground font-neural tracking-wide">Research Topics</div>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-ai-magenta/5 border border-ai-magenta/20">
            <div className="text-3xl font-neural font-bold text-ai-magenta mb-2 tracking-widest">
              {Math.round(portfolioData.blog.reduce((acc, post) => 
                acc + parseInt(post.readTime.split(' ')[0]), 0
              ) / portfolioData.blog.length)}
            </div>
            <div className="text-sm text-muted-foreground font-neural tracking-wide">Avg. Read Time (min)</div>
          </div>
        </motion.div>

        {/* Newsletter/Blog CTA */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-border/50"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h3 className="text-xl font-mono font-semibold mb-4">
            Stay <span className="text-ai-cyan">Updated</span>
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I regularly write about AI/ML research, cloud architecture patterns, and software engineering best practices. 
            Follow me on social media to stay updated with my latest insights.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="ai"
              size="lg"
              onClick={() => window.location.href = '/blog'}
            >
              View All Articles
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-ai-cyan/30 text-ai-cyan hover:bg-ai-cyan/10"
              onClick={() => window.open(portfolioData.personal.linkedin, '_blank')}
            >
              Follow on LinkedIn
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}