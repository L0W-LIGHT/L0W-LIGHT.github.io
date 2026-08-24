import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Capgemini",
    period: "Jul 2025 — Present",
    summary:
      "Working across cloud infrastructure, automation, CI/CD, observability and operational support.",
    points: [
      "Refactored GitHub Actions workflows with dependency caching and parallel execution, reducing release build-and-test cycles from about 22 minutes to about 8 minutes.",
      "Co-developed modular Terraform IaC modules (VPCs, Subnets, EC2, RDS) with state locking to keep staging and production environments aligned.",
      "Containerized backend microservices with Docker and authored standardized Docker Compose orchestration scripts.",
      "Standardized CI/CD pipeline templates and developer documentation across engineering teams.",
      "Configured Prometheus metrics, Grafana alert thresholds and automated infrastructure lifecycle scripts for operational visibility.",
      "Integrated AWS Secrets Manager into deployment pipelines and Kubernetes manifests to remove hardcoded credentials.",
      "Provided operational support covering logs, incident analysis, configuration validation and release validation.",
    ],
  },
  {
    role: "Software Engineer for AI Training",
    company: "Outlier",
    period: "Jun 2025 — Jul 2025",
    summary:
      "Worked on projects involving AI reasoning, software-development tasks and problem solving in Python and JavaScript, contributing to the enhancement of AI's ability to understand complex logic.",
    points: [
      "Software-development and evaluation work across Python and JavaScript.",
    ],
  },
  {
    role: "Data Analytics Intern",
    company: "Interstek Systems",
    period: "Dec 2022 — Mar 2023",
    summary:
      "Built Python data-processing pipelines to preprocess datasets, automate analysis and generate analytics dashboards.",
    points: [
      "Python data-processing pipelines using Pandas and Matplotlib.",
      "Automated analysis workflows and dashboard generation.",
    ],
  },
];