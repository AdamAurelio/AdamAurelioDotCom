// Project showcase. `href` is optional; when present the card links out.
// Icon names refer to src/components/ui/icons.js.

import { site } from "./site";

export const seoDescription =
  "Selected projects by Adam Aurelio — enterprise automation, spec-driven " +
  "development, Oracle applications, my iOS app Matchday Subs, and this " +
  "cloud-deployed website.";

export const projects = [
  {
    icon: "shield-check",
    name: "Access governance",
    stack: ["Python", "Oracle SQL", "Oracle Fusion"],
    blurb:
      "Worked on Oracle Fusion access requests: Python APIs and Oracle SQL, a multi-request cart, speed-ups, and approval routing.",
  },
  {
    icon: "sparkles",
    name: "Spec-driven, AI-assisted delivery",
    stack: ["OpenSpec", "SpecKit", "Azure DevOps"],
    blurb:
      "Developed a modular, spec-driven SDLC framework for enterprise AI-assisted delivery: a gated workflow that turns requirements into work items, plus a business requirements agent.",
  },
  {
    icon: "workflow",
    name: "UiPath Center of Excellence",
    stack: ["UiPath", ".NET", "Azure DevOps", "Docker"],
    blurb:
      "Built the CoE's CI/CD and deployment process (2021–2022): rollback-ready pipelines, change control across affiliates, and retry-safe bots.",
  },
  {
    icon: "chart-column",
    name: "Operational KPI dashboards",
    stack: ["Oracle APEX", "PL/SQL"],
    blurb: "Dashboards for operational KPIs and environmental-compliance reporting.",
  },
  {
    icon: "shirt",
    name: "Matchday Subs",
    stack: ["Capacitor", "JavaScript", "iOS", "Android"],
    blurb:
      "My iOS app for youth soccer coaches: fair playing time and rotations, minutes shared the way top clubs rotate a squad. Works at the field with or without a signal.",
    href: site.links.matchdaySubs,
    hrefLabel: "Get it on the App Store",
  },
  {
    icon: "rocket",
    name: "adamaurelio.com",
    stack: ["React", "AWS", "Terraform", "GitHub Actions"],
    blurb: "This site. Infrastructure as code, CI on every change, and a dev → QA → prod release path.",
    href: site.links.repo,
    hrefLabel: "View source",
  },
];
