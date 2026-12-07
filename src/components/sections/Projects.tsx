import React from "react";
import ProjectCards from "./projects/ProjectCards";
import { projectsData, type ProjectCategory } from "./projects/ProjectsData";

const groups: { category: ProjectCategory; title: string; accent: string; note: string }[] = [
  {
    category: "work",
    title: "Work",
    accent: "Projects",
    note: "AI and automation systems I build and run. The code is private.",
  },
  {
    category: "personal",
    title: "Other",
    accent: "Projects",
    note: "Earlier work and personal projects.",
  },
];

export const Projects: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-custom-bg py-24 px-6" id="projects">

      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute top-20 right-0 z-0 h-100 w-100 rounded-full bg-custom-accent/10 blur-[100px]"></div>
      <div className="pointer-events-none absolute bottom-20 left-0 z-0 h-100 w-100 rounded-full bg-custom-accent/5 blur-[100px]"></div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-custom-cream md:text-5xl">
            My Recent <span className="text-custom-accent">Works</span>
          </h1>
          <p className="mt-4 text-custom-gray text-lg">
            Here are the projects I've worked on recently.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.category} className="mb-20 last:mb-0">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-custom-cream">
                {group.title} <span className="text-custom-accent">{group.accent}</span>
              </h2>
              <p className="mt-3 text-custom-gray">{group.note}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {projectsData
                .filter((project) => project.category === group.category)
                .map((project) => (
                  <div key={project.id} className="w-full" style={{ flex: '0 1 calc(33.333% - 1.5rem)', minWidth: '280px', maxWidth: '350px' }}>
                    <ProjectCards
                      imgPath={project.imgPath}
                      title={project.title}
                      description={project.description}
                      stack={project.stack}
                      ghLink={project.ghLink}
                      isBlog={project.isBlog}
                      demoLink={project.demoLink}
                    />
                  </div>
                ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};
