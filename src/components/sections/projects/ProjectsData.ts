import menteerioImg from "../../../assets/menteerioInterface.jpg";
import pluginMarketplace from "../../../assets/covers/plugin-marketplace.svg";
import slackToTask from "../../../assets/covers/slack-to-task.svg";
import callToTasks from "../../../assets/covers/call-to-tasks.svg";
import meetingNotes from "../../../assets/covers/meeting-notes.svg";
import teamPairing from "../../../assets/covers/team-pairing.svg";
import goalClassifier from "../../../assets/covers/goal-classifier.svg";
import antiFraud from "../../../assets/covers/anti-fraud.svg";
import claudeNotion from "../../../assets/covers/claude-notion.svg";

export type ProjectCategory = "work" | "personal";

export interface Project {
    id: number;
    category: ProjectCategory;
    imgPath: string;
    title: string;
    description: string;
    stack: string[];
    /** Public repository. Leave empty for private work projects. */
    ghLink?: string;
    isBlog: boolean;
    demoLink?: string;
}

export const projectsData: Project[] = [
    // Work projects. The code is private, so the covers are abstract.
    {
        id: 1,
        category: "work",
        imgPath: pluginMarketplace,
        title: "Internal AI Plugin Marketplace",
        description:
            "A team-wide marketplace of Claude Code plugins. I am a main contributor: I built and migrated plugins for planning, call digests, feedback and team onboarding, and I maintain the shared config and docs. I also built the marketplace web UI and 1–5 star plugin ratings, spec-driven and covered by tests.",
        stack: ["Claude Code", "Next.js", "TypeScript", "Prisma", "PostgreSQL", "Playwright", "Vitest"],
        isBlog: false,
    },
    {
        id: 2,
        category: "work",
        imgPath: slackToTask,
        title: "Slack-to-Task Bot",
        description:
            "A Slack bot that turns a thread into a ClickUp task. An LLM writes the task draft, and a person checks and confirms it in an interactive Slack form before the bot creates the task. I built it end to end, and the team uses it every day.",
        stack: ["n8n", "Slack Block Kit", "ClickUp API", "OpenAI API"],
        isBlog: false,
    },
    {
        id: 3,
        category: "work",
        imgPath: callToTasks,
        title: "Call-to-Tasks Pipeline",
        description:
            "A pipeline that reads call transcripts and turns action items into ready-to-review task cards. I built the first version in n8n and now rebuild it as durable Temporal workflows (in progress).",
        stack: ["Temporal", "n8n", "LLM", "ClickUp API"],
        isBlog: false,
    },
    {
        id: 4,
        category: "work",
        imgPath: meetingNotes,
        title: "Meeting Notes Pipeline",
        description:
            "An automated pipeline that records meetings, transcribes them and delivers notes to the right teams. I maintain and extend it: routing, delivery fixes for Drive, Slack and CRM, a speech-to-text benchmark with a model upgrade, and monitoring dashboards.",
        stack: ["n8n", "Speech-to-Text", "Google Drive API", "Slack API", "Looker Studio", "Grafana"],
        isBlog: false,
    },
    {
        id: 5,
        category: "work",
        imgPath: teamPairing,
        title: "Team Pairing Bot",
        description:
            "A Slack bot that pairs colleagues for informal chats, with about 100 participants every month. I took it over and operate it: I added a watchdog that checks every run and a survey loop that collects feedback after each round.",
        stack: ["n8n", "Slack API", "Google Sheets"],
        isBlog: false,
    },
    {
        id: 6,
        category: "work",
        imgPath: goalClassifier,
        title: "LLM Goal Classifier",
        description:
            "A workflow that classifies free-text goals with an LLM and sends uncertain cases to a person for review. The results go to a data warehouse for reporting. I maintain and extend the workflow and its human-in-the-loop review.",
        stack: ["Claude API", "n8n", "BigQuery"],
        isBlog: false,
    },

    // Earlier work and personal projects.
    {
        id: 7,
        category: "personal",
        imgPath: claudeNotion,
        title: "Claude Code + Notion MCP Pipeline",
        description:
            "A local Claude Code workspace connected to Notion through MCP. Slash commands export Notion pages to files, import files back, and turn a page into a study guide (summary, key concepts, Q&A) on a new Notion page.",
        stack: ["Claude Code", "MCP", "Notion API", "JavaScript"],
        ghLink: "https://github.com/tup0g/Claude-notion",
        isBlog: false,
    },
    {
        id: 8,
        category: "personal",
        imgPath: antiFraud,
        title: "Anti-Fraud ML Model",
        description:
            "A team machine learning project that scores transactions for fraud: EDA, feature engineering, modeling and SHAP explanations. The team raised the F1 score from 0.54 to 0.68.",
        stack: ["Python", "pandas", "LightGBM", "SHAP", "Jupyter"],
        ghLink: "https://github.com/tup0g/ScelarXMono-anti-fraud",
        isBlog: false,
    },
    {
        id: 9,
        category: "personal",
        imgPath: menteerioImg,
        title: "Menteerio — AI Mentor",
        description:
            "An AI mentor product I worked on as a trainee. It has two parts: a Python backend with the AI bot and an admin panel (private code), and a React Native mobile app for chatting with the mentor (public repo). I fixed bugs and data logic in the backend, solved user identification in the admin panel, and built the mobile app from scratch: auth, chat UI, English and Ukrainian localization.",
        stack: ["Python", "React Native", "Expo", "TypeScript", "Zustand"],
        ghLink: "https://github.com/tup0g/menteerio-ai-app-front",
        isBlog: false,
    },
];
