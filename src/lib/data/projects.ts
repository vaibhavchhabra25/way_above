import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-interview-agent",
    name: "AI Interview Prep Agent",
    description:
      "An agentic system that simulates technical interviews, adapts questions in real-time, and gives structured feedback using LangGraph state machines.",
    tags: ["Python", "LangGraph", "LangChain", "Redis", "Streamlit"],
    githubUrl: "https://github.com/vaibhavchhabra",
    period: "Feb 2025",
  },
  {
    id: "lip-reading-cnn",
    name: "Automated Lip Reading Module",
    description:
      "A CNN-based visual speech recognition model that decodes speech from lip movements, trained on phoneme-level video datasets.",
    tags: ["Python", "PyTorch", "OpenCV"],
    githubUrl: "https://github.com/vaibhavchhabra",
    period: "Apr 2023",
  },
  {
    id: "coming-soon-1",
    name: "Something's Brewing",
    description: "Next project in progress. Check back soon.",
    tags: [],
    period: "",
    comingSoon: true,
  },
];
