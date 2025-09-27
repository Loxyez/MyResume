"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { portfolioData } from '@/data/portfolio'
import Link from 'next/link'

export default function BlogPage() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/">
              <Button variant="ghost" className="text-ai-cyan hover:text-ai-cyan hover:bg-ai-cyan/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Portfolio
              </Button>
            </Link>
            <h1 className="font-mono font-semibold">Research & Insights</h1>
          </div>
        </div>
      </nav>

      {/* Content */}
      <section
        ref={sectionRef}
        className="pt-20 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-mono font-bold mb-4">
              <span className="text-gradient">All Articles</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Deep dives into AI/ML research, financial modeling, and technical analysis
            </p>
          </motion.div>

          {/* Blog Posts */}
          <div className="space-y-8">
            {portfolioData.blog.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-ai-cyan/30 transition-all duration-300 group cursor-pointer">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-mono group-hover:text-ai-cyan transition-colors mb-3">
                      {post.title}
                    </CardTitle>
                    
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

                    <div className="bg-muted/20 border-l-4 border-ai-cyan/50 pl-4 py-3 rounded-r-lg mb-4">
                      <h4 className="text-sm font-semibold text-ai-cyan mb-2 uppercase tracking-wide">
                        Abstract
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {post.abstract}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {post.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="px-3 py-1 bg-ai-violet/10 border border-ai-violet/20 text-ai-violet rounded-full text-sm font-mono"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div className="text-sm text-muted-foreground font-mono">
                        Article #{String(index + 1).padStart(3, '0')}
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-ai-cyan hover:text-ai-cyan hover:bg-ai-cyan/10"
                        onClick={() => {
                          if (post.slug.startsWith('http')) {
                            window.open(post.slug, '_blank')
                          } else {
                            window.location.href = `/blog/${post.slug}`
                          }
                        }}
                      >
                        Read Article →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}