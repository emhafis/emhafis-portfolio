import { Container } from "@/components/layout/container";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project/project-card";
import Link from "next/link";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <Container>
        {/* Header Section: Kiri (Judul) & Kanan (Tombol) */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold tracking-tight">
              Selected Projects
            </h2>
            <p className="mt-4 text-muted-foreground">
              A collection of projects that showcase my skills, creativity, and
              problem-solving approach.
            </p>
          </div>

          {/* Tombol yang otomatis sejajar di desktop, dan di bawah di mobile */}
          <Link
            href="/projects"
            className="group flex w-fit shrink-0 items-center gap-2 rounded-full border-2 border-muted px-6 py-3 text-sm font-medium transition-all duration-300 hover:bg-foreground hover:text-background"
          >
            Show All Projects
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </Container>
    </section>
  );
}