"use client";

import React from 'react';
import { PythonIcon, SqlIcon, GcpIcon, AirflowIcon, DockerIcon, SnowflakeIcon, LookerIcon, KafkaIcon, DbtIcon } from '@/components/icons/tech-icons';
import { cn } from '@/lib/utils';
import { BrainCircuit } from 'lucide-react';

const skills = [
  { name: 'Python', icon: PythonIcon },
  { name: 'SQL', icon: SqlIcon },
  { name: 'GCP', icon: GcpIcon },
  { name: 'Airflow', icon: AirflowIcon },
  { name: 'Docker', icon: DockerIcon },
  { name: 'Snowflake', icon: SnowflakeIcon },
  { name: 'Looker Studio', icon: LookerIcon },
  { name: 'Machine Learning', icon: BrainCircuit },
  { name: 'Kafka', icon: KafkaIcon },
  { name: 'dbt', icon: DbtIcon },
];

export function SkillsSection({ className }: { className?: string }) {
  const extendedSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className={cn("w-full py-20 overflow-hidden bg-muted/30", className)}>
      <div className="container mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills</h2>
        <div className="relative group/marquee" style={{ perspective: '1000px' }}>
          <div className="w-full overflow-hidden">
            <div className="flex animate-marquee motion-reduce:animate-none group-hover/marquee:[animation-play-state:paused]">
              {extendedSkills.map((skill, index) => (
                <div key={index} className="flex-shrink-0 mx-4 w-40">
                    <div className="flex flex-col items-center justify-center p-4 bg-background rounded-lg shadow-md h-full transition-transform duration-300 hover:scale-110">
                      <skill.icon className="h-16 w-16 text-muted-foreground transition-transform duration-300 group-hover:scale-110" />
                      <span className="mt-2 text-sm font-medium">{skill.name}</span>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
