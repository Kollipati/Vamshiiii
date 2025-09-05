"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Optimizing SQL Queries in BigQuery',
    date: '2023-10-15',
    preview: 'A deep dive into query performance tuning in Google BigQuery, covering clustering, partitioning, and more...',
    content: 'Full blog post content about optimizing SQL queries would go here. This includes code examples, best practices, and performance benchmarks.',
  },
  {
    title: 'Building Your First Data Pipeline with Airflow',
    date: '2023-09-22',
    preview: 'A step-by-step guide to creating, scheduling, and monitoring a data pipeline using Apache Airflow.',
    content: 'The full tutorial on building a data pipeline with Airflow would be detailed here, from installation to DAG creation and execution.',
  },
  {
    title: 'The Rise of dbt in Modern Data Stacks',
    date: '2023-08-30',
    preview: 'Exploring how dbt (Data Build Tool) is revolutionizing the T in ELT and enabling analytics engineering.',
    content: 'A comprehensive analysis of dbt\'s role in the modern data stack. This would cover its core concepts, benefits, and integration with other tools like Snowflake.',
  },
];

export function BlogSection({ className }: { className?: string }) {
  return (
    <section id="blog" className={cn("w-full py-20 px-4 bg-muted/30", className)}>
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Blog</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 hover:shadow-xl scroll-reveal" style={{animationDelay: `${index * 100}ms`}}>
                  <CardHeader>
                    <CardTitle>{post.title}</CardTitle>
                    <CardDescription>{post.date}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{post.preview}</p>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button variant="link" className="p-0 font-bold group-hover:text-primary transition-all duration-300">
                      Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl">{post.title}</DialogTitle>
                  <CardDescription>{post.date}</CardDescription>
                </DialogHeader>
                <div className="prose dark:prose-invert mt-4 max-h-[60vh] overflow-y-auto">
                  <p>{post.content}</p>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
