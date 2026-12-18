import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import Image from "next/image";
import { FiLock } from "react-icons/fi";
import { GithubLogo } from "../icons";
import { Project } from "./project-data";

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  githubUrl,
  isPrivate,
}: Project) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-accent transition-all hover:border-primary/50">
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden bg-accent">
        <Image
          src={image}
          alt={title}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain transition-transform duration-300 group-hover:scale-105"
          fill
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="rounded-full">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          {isPrivate ? (
            <>
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <FiLock aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                Private repository. Contact me to request access to the code.
              </p>
            </>
          ) : (
          githubUrl && (
            <Button
              variant="outline"
              className="rounded-full shadow-none"
              asChild
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubLogo className="mr-1 h-4 w-4" />
                View Code
              </a>
            </Button>
          )
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;