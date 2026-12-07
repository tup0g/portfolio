import {
  SiClaude, SiOpenai, SiTemporal, SiSlack, SiClickup, SiGoogleappsscript, SiZapier,
  SiTypescript, SiJavascript, SiReact, SiNextdotjs, SiNodedotjs, SiTailwindcss, SiVite, SiPrisma,
  SiPostgresql, SiGooglebigquery, SiLooker, SiGrafana,
  SiPython, SiGit, SiGithubactions, SiVitest, SiDocker,
} from "react-icons/si";
import { TbPlugConnected, TbBrandReactNative, TbBrandCSharp, TbMasksTheater } from "react-icons/tb";
import { N8nIcon } from "./N8nIcon";

function Techstack() {
  const icons = [
    // AI engineering
    { icon: <SiClaude />, name: "Claude Code" },
    { icon: <TbPlugConnected />, name: "MCP" },
    { icon: <SiOpenai />, name: "LLM APIs" },
    // Automation
    { icon: <N8nIcon />, name: "n8n" },
    { icon: <SiTemporal />, name: "Temporal" },
    { icon: <SiSlack />, name: "Slack API" },
    { icon: <SiClickup />, name: "ClickUp API" },
    { icon: <SiGoogleappsscript />, name: "Apps Script" },
    { icon: <SiZapier />, name: "Zapier" },
    // Web
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <SiJavascript />, name: "JavaScript" },
    { icon: <SiReact />, name: "React" },
    { icon: <TbBrandReactNative />, name: "React Native" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiNodedotjs />, name: "Node.js" },
    { icon: <SiTailwindcss />, name: "Tailwind" },
    { icon: <SiVite />, name: "Vite" },
    { icon: <SiPrisma />, name: "Prisma" },
    // Data
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiGooglebigquery />, name: "BigQuery" },
    { icon: <SiLooker />, name: "Looker Studio" },
    { icon: <SiGrafana />, name: "Grafana" },
    // Other
    { icon: <SiPython />, name: "Python" },
    { icon: <TbBrandCSharp />, name: "C#" },
    { icon: <SiGit />, name: "Git" },
    { icon: <SiGithubactions />, name: "GitHub Actions" },
    { icon: <TbMasksTheater />, name: "Playwright" },
    { icon: <SiVitest />, name: "Vitest" },
    { icon: <SiDocker />, name: "Docker" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 pb-12 md:grid-cols-4 lg:grid-cols-6">
      {icons.map((item, index) => (
        <div
          key={index}
          className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-custom-accent/20 bg-custom-card py-8 text-4xl text-custom-gray transition-all duration-300 hover:scale-110 hover:border-custom-accent hover:text-custom-accent hover:shadow-[0_0_15px_rgba(139,125,107,0.3)]"
        >
          {item.icon}
          <span className="text-xs opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Techstack;
