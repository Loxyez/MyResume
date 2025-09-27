"use client"

import { motion } from 'framer-motion'
import { ArrowLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function BlogNotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl font-mono font-bold text-ai-cyan mb-4">404</div>
          <h1 className="text-2xl sm:text-3xl font-mono font-bold mb-4">
            Article Not Found
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            The blog post you're looking for doesn't exist or may have been moved. 
            Let's get you back to exploring the available articles.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/blog">
              <Button variant="ai" size="lg">
                <Search className="h-4 w-4 mr-2" />
                Browse All Articles
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Portfolio
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}