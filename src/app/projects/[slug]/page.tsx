import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS_DATA } from '@/data/projectsData';
import { ProjectDetailClient } from './ProjectDetailClient';

interface Props {
  params: {
    slug: string;
  };
}

// Next.js App Router static params generation
export async function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({
    slug: project.slug,
  }));
}

// Next.js App Router dynamic metadata generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = PROJECTS_DATA.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: 'Project Not Found | Atharv Portfolio',
      description: 'The requested project case study could not be found.',
    };
  }

  return {
    title: `${project.title} — ${project.subtitle} | Atharv Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Case Study`,
      description: project.description,
      type: 'article',
      url: `https://atharvvyas.com/projects/${project.slug}`,
    },
    alternates: {
      canonical: `https://atharvvyas.com/projects/${project.slug}`,
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = PROJECTS_DATA.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
