import React from "react";
import Type from "../Type";
import { AiFillGithub } from "react-icons/ai";
import { MdEmail } from "react-icons/md";
import { BsMouse } from "react-icons/bs";
import { Link } from "react-router-dom";

export const Home: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
        {/* Background blobs (anchored to this section) \*/}
        <div className="pointer-events-none absolute top-1/4 left-1/2 z-0 h-130 w-130 -translate-x-1/2 rounded-full bg-linear-to-br from-custom-accent/25 via-custom-accent/10 to-transparent blur-[120px] opacity-90"></div>
        <div className="pointer-events-none absolute bottom-1/5 right-1/4 z-0 h-105 w-105 rounded-full bg-linear-to-tl from-custom-accent/18 via-custom-accent/8 to-transparent blur-[110px] opacity-80"></div>

        <div className="-mt-20 relative z-10 flex flex-col items-center px-6 text-center">
          {/* Greeting */}
          <div className="mb-6 flex items-center justify-center gap-3 fade-up-soft">
            <h2 className="text-custom-cream text-xl font-normal tracking-wide md:text-4xl">
              Hi There
            </h2>
            <span
              className="wave text-2xl md:text-3xl"
              role="img"
              aria-label="wave"
            >
              👋🏻
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-custom-cream mb-6 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl lg:text-8xl fade-up-delay-1">
            I'm{" "}
            <span className="bg-linear-to-r from-custom-accent to-custom-cream bg-clip-text text-transparent">
              Mykhailo Skrypkovskyi
            </span>
          </h1>

          {/* Typewriter */}
          <div className="mb-12 flex justify-center fade-up-delay-2 h-50px">
            <div className="font-mono text-2xl font-semibold text-custom-accent md:text-3xl lg:text-4xl">
              <Type />
            </div>
          </div>
        </div>

        {/* Scroll Indicator (Absolutely positioned at the bottom) */}
        <div className="absolute bottom-32 z-10 animate-bounce">
          <BsMouse className="text-custom-gray text-3xl" />
        </div>
      </section>

      <section
        className="relative flex w-full flex-col items-center justify-center py-24 px-6"
        id="about"
      >
        <div className="max-w-4xl space-y-8 text-center">
          <h2 className="text-custom-cream text-3xl font-bold tracking-wide md:text-4xl">
            LET ME <span className="text-custom-accent">INTRODUCE</span> MYSELF
          </h2>

          <p className="text-custom-gray text-lg leading-relaxed md:text-xl md:leading-relaxed">
            I'm an{" "}
            <span className="text-custom-cream font-semibold">AI &amp; Automation Engineer</span>{" "}
            who builds AI agents, LLM-powered
            tools and automations that take routine work off people's plates —
            from Slack bots to call-to-task pipelines.
          </p>

          <p className="text-custom-gray text-lg leading-relaxed md:text-xl md:leading-relaxed">
            I work with AI coding agents like{" "}
            <span className="text-custom-accent font-semibold">Claude Code</span> and{" "}
            <span className="text-custom-accent font-semibold">Codex</span>, build workflows on{" "}
            <span className="text-custom-accent font-semibold">n8n</span> and{" "}
            <span className="text-custom-accent font-semibold">Temporal</span>, and connect LLMs to real tools through{" "}
            <span className="text-custom-accent font-semibold">MCP</span>. I write code mostly in TypeScript and Python, and I
            keep a person in the loop wherever a mistake would be costly.
          </p>

          <p className="text-custom-gray text-lg leading-relaxed md:text-xl md:leading-relaxed">
            My key areas of interest include{" "}
            <span className="text-custom-accent font-semibold">AI technologies</span> — LLMs, agents and the frameworks around
            them —{" "}
            <span className="text-custom-accent font-semibold">Workflow Automation</span> and{" "}
            <span className="text-custom-accent font-semibold">Software Engineering</span> in general, from web and mobile apps to
            backend systems. I also study Software Engineering at Igor Sikorsky
            Kyiv Polytechnic Institute.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-col justify-center gap-6 sm:flex-row">
            <Link
              to="/projects"
              className="group relative overflow-hidden border-2 border-custom-accent text-custom-accent hover:text-custom-bg flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-custom-accent/30"
            >
              <span className="absolute inset-0 bg-custom-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              <AiFillGithub className="relative z-10 text-2xl" />
              <span className="relative z-10">Check my work</span>
            </Link>

            <a
              href="https://t.me/tup_og"
              className="group relative overflow-hidden bg-custom-accent text-custom-bg hover:text-custom-bg flex items-center justify-center gap-3 rounded-xl px-8 py-4 font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-custom-cream/20"
            >
              <span className="absolute inset-0 bg-custom-cream translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              <MdEmail className="relative z-10 text-2xl" />
              <span className="relative z-10">Contact Me</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
