"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project/project-card";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  const router = useRouter();

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12">
        <Button
          variant="ghost"
          className="mb-6 px-0"
          onClick={() => router.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>

        <h1 className="text-5xl font-bold">
          Projects
        </h1>

        <p className="mt-2 text-muted-foreground">
          A collection of projects, experiments,
          and creative work.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>
    </main>
  );
}