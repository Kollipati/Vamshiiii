"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const allProjects = [
  {
    category: 'Data Engineer',
    title: 'Real-time Analytics Pipeline',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'data pipeline',
    description: 'Developed a real-time data streaming and analytics pipeline using Kafka, Spark, and GCP.',
    tech: ['Kafka', 'Spark', 'GCP', 'Python'],
  },
  {
    category: 'Analytics',
    title: 'Customer Segmentation Analysis',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'analytics dashboard',
    description: 'Performed customer segmentation using ML models to identify key customer groups for targeted marketing.',
    tech: ['Python', 'Scikit-learn', 'SQL'],
  },
  {
    category: 'Dashboards',
    title: 'Sales Performance Dashboard',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'sales dashboard',
    description: 'Created an interactive sales dashboard in Looker Studio to track KPIs and performance metrics.',
    tech: ['Looker Studio', 'BigQuery', 'SQL'],
  },
  {
    category: 'Machine Learning',
    title: 'Fraud Detection Model',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'machine learning',
    description: 'Built and deployed a machine learning model to detect fraudulent transactions with 99.5% accuracy.',
    tech: ['TensorFlow', 'Python', 'GCP AI Platform'],
  },
  {
    category: 'Data Engineer',
    title: 'Cloud Data Warehouse',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'cloud database',
    description: 'Designed and implemented a scalable cloud data warehouse using Snowflake, enabling BI and analytics.',
    tech: ['Snowflake', 'dbt', 'SQL'],
  },
  {
    category: 'Dashboards',
    title: 'Marketing ROI Dashboard',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'marketing chart',
    description: 'Developed a dashboard to measure and visualize marketing campaign ROI and attribution.',
    tech: ['Tableau', 'SQL', 'Python'],
  },
];

const categories = ['All', 'Data Engineer', 'Analytics', 'Dashboards', 'Machine Learning'];


export function ProjectsSection({ className }: { className?: string }) {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className={cn("w-full py-20 px-4 bg-muted/30", className)}>
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">Projects</h2>
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <Button key={cat} variant={filter === cat ? 'default' : 'outline'} onClick={() => setFilter(cat)}
              className="rounded-full px-4 transition-all duration-300 hover:shadow-primary/20 hover:scale-105"
            >
              {cat}
            </Button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-xl scroll-reveal" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={600}
                      height={400}
                      data-ai-hint={project.aiHint}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                  </CardHeader>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  <Image src={project.image} alt={project.title} width={600} height={400} data-ai-hint={project.aiHint} className="rounded-lg" />
                  <div>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <h4 className="font-bold mb-2">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <div key={t} className="bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">{t}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
