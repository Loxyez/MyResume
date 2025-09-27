"use client"

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, Tag, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { portfolioData } from '@/data/portfolio'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  // Find the blog post by slug
  const post = portfolioData.blog.find(p => p.slug === params.slug)
  
  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/blog">
              <Button variant="ghost" className="text-ai-cyan hover:text-ai-cyan hover:bg-ai-cyan/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm">
                Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <article
        ref={sectionRef}
        className="pt-20 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl font-mono font-bold mb-6 leading-tight">
              <span className="text-gradient">{post.title}</span>
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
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

            {/* Keywords */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-3 py-1 bg-ai-violet/10 border border-ai-violet/20 text-ai-violet rounded-full text-sm font-mono"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Abstract */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-muted/20 border-l-4 border-ai-cyan/50 pl-6 py-6 rounded-r-lg">
              <h2 className="text-lg font-semibold text-ai-cyan mb-4 uppercase tracking-wide">
                Abstract
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {post.abstract}
              </p>
            </div>
          </motion.div>

          {/* Article Content Placeholder */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <div className="bg-muted/30 border border-ai-cyan/20 rounded-lg p-8 text-center">
                <h3 className="text-xl font-mono font-semibold text-ai-cyan mb-4">
                  Full Article Content
                </h3>
                <p className="text-muted-foreground mb-6">
                  This is a placeholder for the full article content. In a real implementation, 
                  you would fetch the full article content from a CMS, markdown files, or database.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="ai"
                    size="lg"
                    onClick={() => {
                      // If this post has an external URL, redirect there
                      if (post.slug.startsWith('http')) {
                        window.open(post.slug, '_blank')
                      } else {
                        // Otherwise show a message about content being available soon
                        alert('Full article content coming soon! This is currently a demo.')
                      }
                    }}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Read Full Article
                  </Button>
                  <Link href="/blog">
                    <Button variant="outline" size="lg">
                      Browse More Articles
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Related Articles */}
          <motion.div
            className="pt-8 border-t border-border/50"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-xl font-mono font-semibold mb-6">
              More <span className="text-ai-cyan">Articles</span>
            </h3>
            <div className="grid gap-4">
              {portfolioData.blog
                .filter(p => p.id !== post.id)
                .slice(0, 2)
                .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  href={relatedPost.slug.startsWith('http') ? relatedPost.slug : `/blog/${relatedPost.slug}`}
                  target={relatedPost.slug.startsWith('http') ? '_blank' : '_self'}
                  className="block p-4 bg-muted/20 border border-border/50 rounded-lg hover:border-ai-cyan/30 transition-colors group"
                >
                  <h4 className="font-mono font-semibold group-hover:text-ai-cyan transition-colors mb-2">
                    {relatedPost.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {relatedPost.abstract}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(relatedPost.date).toLocaleDateString()}
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    {relatedPost.readTime}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </article>
    </div>
  )
}