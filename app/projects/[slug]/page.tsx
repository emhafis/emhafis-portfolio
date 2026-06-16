import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { BackButton } from "@/components/ui/back-button";

import { ProjectGallery } from "@/components/project/project-gallery";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 lg:py-20">
      <div className="space-y-12">
        {/* HEADER SECTION */}
        <div>
          <BackButton />
          <p className="text-sm font-medium text-muted-foreground">
            {project.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold tratext-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-muted-foreground max-w-3xl">
            {project.summary}
          </p>
        </div>

        {/* GALLERY DENGAN THUMBNAIL KLIK */}
        {project.images && project.images.length > 0 && (
          <ProjectGallery images={project.images} title={project.title} />
        )}

        {/* TWO-COLUMN GRID LAYOUT */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">

          {/* LEFT COLUMN: Main Content */}
          <div className="space-y-10 lg:col-span-2">
            {project.problem && (
              <section className="space-y-1">
                <h2 className="font-semibold">
                  Problem
                </h2>
                <p className="text-muted-foreground whitespace-pre-line">
                  {project.problem}
                </p>
              </section>
            )}

            {project.solution && (
              <section className="space-y-1">
                <h2 className="font-semibold">
                  Solution
                </h2>
                <p className="text-muted-foreground whitespace-pre-line">
                  {project.solution}
                </p>
              </section>
            )}

            {project.impact && (
              <section className="space-y-1">
                <h2 className="font-semibold">
                  Impact
                </h2>
                <p className="text-muted-foreground whitespace-pre-line">
                  {project.impact}
                </p>
              </section>
            )}
          </div>

          {/* RIGHT COLUMN: Sidebar Metadata */}
          <div className="space-y-2 lg:sticky lg:top-8 h-fit">

            {/* Tech Stack */}
            {project.tech && project.tech.length > 0 && (
              <section className="rounded-xl border p-6 bg-card">
                <h2 className="mb-4 text-lg font-semibold tracking-tight">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary" className="px-2.5 py-1 text-xs font-medium">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </section>
            )}

            {/* What I Learned */}
            {project.learned && project.learned.length > 0 && (
              <section className="rounded-xl border p-6 bg-card">
                <h2 className="mb-4 text-lg font-semibold tracking-tight">
                  What I Learned
                </h2>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-4 leading-relaxed">
                  {project.learned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Links */}
            {/* Links */}
            {(project.github || project.demo) && (
              <section className="rounded-xl border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold tracking-tight">
                  Links
                </h2>

                <div className="flex flex-col gap-3">

                  {/* LIVE */}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
            group
            flex
            items-center
            justify-center
            gap-2
            rounded-full
            border-2
            border-muted
            px-6
            py-3
            text-sm
            font-medium
            transition-all
            duration-300
            hover:bg-foreground
            hover:text-background
          "
                    >
                      Live

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="
              size-4
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="
                m4.5 19.5
                15-15
                m0 0
                H8.25
                m11.25 0
                v11.25
              "
                        />
                      </svg>
                    </a>
                  )}

                  {/* GITHUB */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                                  inline-flex
                                  items-center
                                  justify-center
                                  rounded-full
                                  border
                                  px-6
                                  py-3
                                  text-sm
                                  transition-colors
                                  hover:bg-accent
                                "
                    >
                      View GitHub
                    </a>
                  )}

                </div>
              </section>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}