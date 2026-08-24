import type { SkillGroup } from "./types";

export interface CurrentlyBuildingData {
  kind: string;
  title: string;
  status: string;
  shortDescription: string;
  description: string[];
  why: string;
  implemented: string[];
  exploring: string[];
  technologies: string[];
  architecture: {
    label: string;
    steps: string[];
  };
}

export const currentlyBuilding: CurrentlyBuildingData = {
  kind: "Networking · Systems",
  title: "Adaptive Network Optimization System",
  status: "IN PROGRESS",
  shortDescription:
    "Building an intelligent network optimization system that measures real-time network conditions to identify communication bottlenecks and recommend optimal configurations.",
  description: [
    "This project explores adaptive optimization of remote communication by benchmarking different network and communication configurations and comparing their behavior under changing conditions.",
    "It is being developed from the networking and systems layer upward, using Linux networking tooling and SSH to collect measurements and run controlled experiments.",
    "Collected performance data is used to identify patterns and develop configuration recommendations.",
  ],
  why: "I wanted to explore the difference between monitoring a system and actually using its telemetry to make decisions. Network performance is affected by multiple interacting variables, so this project is an attempt to connect measurement, experimentation and automated configuration recommendations.",
  implemented: [
    "Measures real-time network conditions: latency, packet loss, bandwidth, jitter and CPU utilization.",
    "Uses Linux networking tooling and SSH to collect measurements and run controlled experiments.",
    "Benchmarks different network and communication configurations under changing conditions.",
    "Builds a performance dataset used to identify patterns and develop configuration guidance.",
  ],
  exploring: [
    "Prometheus and Grafana for continuous telemetry and visualization.",
    "Machine-learning and LLM-based approaches as a potential recommendation layer.",
  ],
  technologies: [
    "Python",
    "Linux",
    "Networking",
    "SSH",
    "TCP/IP",
    "Prometheus",
    "Grafana",
    "ML / LLMs",
  ],
  architecture: {
    label: "Measurement to recommendation",
    steps: [
      "Network",
      "Measurements",
      "Benchmarking",
      "Performance Dataset",
      "Analysis",
      "Configuration Recommendation",
    ],
  },
};