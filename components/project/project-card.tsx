import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <Card
        className="
          flex
          h-full
          flex-col
          overflow-hidden
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-lg
          pt-0
        "
      >
        <div className="aspect-video overflow-hidden rounded-t-xl">
          <Image
            src={
              project.images?.[0] ||
              "/placeholder-project.png"
            }
            alt={project.title}
            width={1200}
            height={675}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              hover:scale-105
            "
          />
        </div>

        {/* 1. Tambahkan 'flex flex-col flex-1' di CardContent */}
        <CardContent className="flex flex-1 flex-col p-6">
          <p className="text-sm text-muted-foreground">
            {project.category}
          </p>

          <h3 className="mt-2 text-xl font-semibold">
            {project.title}
          </h3>

          <p className="mt-3 text-muted-foreground line-clamp-2">
            {project.summary}
          </p>

          {/* {project.tech && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border
                    px-2
                    py-1
                    text-xs
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          )} */}

          {/* 2. Ubah 'mt-6' menjadi 'mt-auto pt-6' */}
          <div className="mt-auto pt-6 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {project.year}
            </span>

            <span className="text-sm font-medium">
              View
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}