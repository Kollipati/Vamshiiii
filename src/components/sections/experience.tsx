
"use client";

import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

const experienceData = [
  {
    type: 'experience',
    title: 'Senior Data Engineer',
    subtitle: 'Tech Solutions Inc.',
    period: '2020 - Present',
    description: 'Led the design and implementation of scalable data pipelines on GCP. Developed and maintained ETL processes, reducing data processing time by 40%.',
  },
  {
    type: 'experience',
    title: 'Data Engineer',
    subtitle: 'Data Insights LLC',
    period: '2018 - 2020',
    description: 'Built and managed data warehousing solutions using BigQuery and Snowflake. Collaborated with analysts to create dashboards in Looker Studio.',
  },
  {
    type: 'experience',
    title: 'Junior Data Analyst',
    subtitle: 'Analytics Corp',
    period: '2016 - 2018',
    description: 'Cleaned and analyzed datasets to generate reports for business stakeholders. Assisted in the development of data models.',
  },
];

const educationData = [
    {
        type: 'education',
        degree: 'M.S. in Computer Science',
        university: 'University of Technology',
        period: '2014 - 2016',
        description: 'Specialized in Data Science and Machine Learning. Published research on efficient data processing algorithms.',
    },
    {
        type: 'education',
        degree: 'B.S. in Information Technology',
        university: 'State College',
        period: '2010 - 2014',
        description: 'Graduated with honors. President of the coding club.',
    },
];

const TimelineItem = ({ item, index }: { item: any; index: number; }) => {
  const DefaultIcon = item.type === 'experience' ? Briefcase : GraduationCap;
  const Icon = item.icon || DefaultIcon;
  
  return (
    <div className="relative pl-16 mb-8">
       <div className="absolute left-5 top-1 h-full w-0.5 bg-border" />
      <div className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-background border-2 border-primary/20 text-primary">
        <Icon className="h-7 w-7" />
      </div>
      <div 
        className="ml-4 p-4 rounded-lg bg-card border scroll-reveal"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <h3 className="text-lg font-semibold">{item.title || item.degree}</h3>
        <p className="text-sm text-muted-foreground">{item.subtitle || item.university}</p>
        <p className="text-xs text-muted-foreground/80 mt-1">{item.period}</p>
        <p className="mt-3 text-sm text-muted-foreground/90">{item.description}</p>
      </div>
    </div>
  );
};


export function ExperienceSection({ className }: { className?: string }) {
  return (
    <section id="experience" className={cn("w-full py-20 px-4", className)}>
      <div className="container mx-auto max-w-4xl">
        <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                Experience
            </h2>
             <div className="relative">
                {experienceData.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                ))}
            </div>
        </div>

        <div>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                Education
            </h2>
            <div className="relative">
                {educationData.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
