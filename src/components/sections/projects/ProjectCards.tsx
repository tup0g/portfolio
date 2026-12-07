import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { TbLock } from "react-icons/tb";

interface ProjectCardProps {
  imgPath: string;
  title: string;
  description: string;
  stack?: string[];
  ghLink?: string;
  isBlog: boolean;
  demoLink?: string;
}

function ProjectCards(props: ProjectCardProps) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-custom-card border border-gray-800 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-custom-accent/50 hover:shadow-custom-accent/20">

      {/* Container for Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={props.imgPath}
          alt={props.title}
          className="h-full w-full object-cover object-top transition-all duration-2000 ease-in-out group-hover:object-bottom"
        />
        {/* Overlay effect */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-300"></div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 text-xl font-bold text-custom-cream group-hover:text-custom-accent transition-colors">
          {props.title}
        </h3>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-custom-gray">
          {props.description}
        </p>

        {/* Tech stack */}
        {props.stack && props.stack.length > 0 && (
          <ul className="mb-6 flex flex-wrap gap-2">
            {props.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-custom-accent/30 px-2 py-0.5 font-mono text-xs text-custom-accent"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {/* Buttons Area */}
        <div className="mt-auto flex gap-4">
          {props.ghLink ? (
            <a
              href={props.ghLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-custom-accent px-4 py-2 text-sm font-semibold text-custom-bg transition-all hover:bg-custom-cream hover:text-custom-bg"
            >
              <BsGithub /> {props.isBlog ? "Blog" : "GitHub"}
            </a>
          ) : (
            <span className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-custom-gray">
              <TbLock /> Private work project
            </span>
          )}

          {!props.isBlog && props.demoLink && (
            <a
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg border border-custom-accent px-4 py-2 text-sm font-semibold text-custom-accent transition-all hover:bg-custom-accent hover:text-custom-bg"
            >
              <CgWebsite /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCards;
