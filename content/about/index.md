---
title: "About Me"
date: 2024-12-01T10:02:47-07:00
tags:
  [
    "portfolio",
    "about me",
    "personal website",
    "projects",
    "education",
    "work experience",
    "profile",
    "skills",
  ]
draft: false
hidemeta: true
disableShare: true

# The page is drawn by layouts/about/single.html from the fields below;
# the body text under the front matter is the intro next to the photo.
role: "Software Engineer"
company: "UiPath"
location: "Bellevue, WA"

experience:
  - role: "Software Engineer"
    company: "UiPath"
    dates: "Dec 2025 – Present"
    location: "Bellevue, USA"
    current: true
    points:
      - "Manage the company's infrastructure, running and operating containerized services on **Kubernetes** and **Docker**."
      - "Build DevOps tooling in **Go**, including Kubernetes operators and controllers built with **Kubebuilder**."
      - "Write unit and integration tests with the **Ginkgo** testing framework to keep infrastructure code reliable."
  - role: "Software Development Engineer Intern"
    company: "Amazon"
    dates: "May 2025 – Aug 2025"
    location: "Seattle, USA"
    points:
      - "Automated AWS SES provisioning for QuickSight across regions, cutting setup time from **4–5 days to under 1 day** and reducing manual effort by **~80%**."
      - "Enabled cross-region email notifications via automated domain verification, identities, and SNS/Lambda for bounces/complaints; eliminated delivery failures in target regions."
      - "Drove design-to-prod execution with CDK-based, least-privilege IaC; validated in sandbox and shipped via internal CI/CD."
      - "Migrated internal service gateway proxies (AppService → Brazil Config) and refactored APIs to modern patterns."
      - "Improved monitoring with region-aware CDK alarms, increasing signal quality and incident detection."
  - role: "Data Analyst"
    company: "Ganit Inc"
    dates: "Feb 2022 – Mar 2023"
    location: "India"
    points:
      - "Built **RESTful APIs** in **Python** serving machine learning models that extracted metadata from medical prescriptions with **92% accuracy**."
      - "Automated data workflows with **Bash**, **Python**, and **AWS EC2**, including scheduled dashboard refreshes."
      - "Automated error-handling pipelines in Python, reducing manual investigation time by **50%**."
      - "Managed **code reviews and pull requests** in Git to keep code high-quality and maintainable."

projects:
  - name: "Homelab"
    url: "https://github.com/Abhishek-1804/homelab"
    text: "A single-node Kubernetes cluster on a headless laptop, set up end to end from code and reachable only over Tailscale."
    tech: ["k3s", "Terraform", "AWS", "Tailscale", "mise", "kind", "1Password"]
  - name: "chess-rs"
    url: "https://github.com/Abhishek-1804/chess-rs"
    text: "A native desktop chess app with a ~2760 Elo engine and online play by join code. **Fully vibe coded:** an AI coding agent wrote all of the code."
    tech: ["Rust", "egui", "Tokio", "iroh", "mise", "Claude Code"]
  - name: "Email Optimizer"
    url: "https://github.com/Abhishek-1804/email-optimizer"
    text: "A multi-account Gmail client that groups mail by sender so you can filter spam in bulk, without storing passwords."
    tech: ["Next.js", "React", "TypeScript", "IMAP", "Google OAuth", "Clerk", "Drizzle", "SQLite"]
  - name: "Notion Notes App"
    url: "https://github.com/Abhishek-1804/notion_notes_app"
    text: "A containerized app for managing Notion notes with Siri Shortcuts, deployed on DigitalOcean."
    tech: ["Flask", "Python", "Nix", "Docker", "DigitalOcean", "Traefik", "Notion API", "OpenAI API"]

opensource:
  - name: "tldr-pages"
    url: "https://github.com/tldr-pages/tldr"
    badge: "51.8k+ stars"
    text: "Resolve issues and add or improve command pages such as `chat`, `lazygit`, and `speedtest`."
    link: "https://github.com/tldr-pages/tldr/commits/main/?author=Abhishek-1804"
    linkText: "View contributions"

skills:
  - group: "Programming"
    items: ["Go", "Python", "SQL", "JavaScript", "TypeScript", "HTML/CSS"]
  - group: "Cloud & DevOps"
    items: ["Kubernetes", "Kubebuilder", "Docker", "AWS", "Firebase", "Linux", "CI/CD"]
  - group: "Web Development"
    items: ["React", "Next.js", "Node.js", "Express", "REST APIs"]
  - group: "AI"
    items: ["LangChain", "MCP", "RAG"]
  - group: "Machine Learning"
    items: ["Deep Learning", "Transfer Learning", "OpenCV", "Reinforcement Learning"]
  - group: "Data Analysis"
    items: ["NumPy", "Pandas", "Power BI", "Excel"]
  - group: "Databases"
    items: ["PostgreSQL", "MSSQL", "MongoDB"]
  - group: "Tooling & Testing"
    items: ["Git", "Ginkgo", "Pytest", "Bash"]
  - group: "Practices"
    items: ["Agile", "SDLC"]

education:
  - degree: "M.S. in Computer Science"
    school: "Arizona State University"
    coursework: ["Machine Learning Acceleration", "Information Assurance and Security", "Operating Systems", "Cloud Computing", "Data Processing"]
  - degree: "B.Tech in Aeronautical Engineering"
    school: "Manipal Institute of Technology"
    coursework: ["Python", "C", "Statistics", "Data Structures", "Web Development"]

contact:
  - name: "email"
    label: "Email"
    url: "mailto:abhidp55@gmail.com"
  - name: "email"
    label: "Message me"
    url: "/contact/"
  - name: "github"
    label: "GitHub"
    url: "https://github.com/Abhishek-1804"
  - name: "linkedin"
    label: "LinkedIn"
    url: "https://linkedin.com/in/abhishekdeshpande18"
---

I'm a **Software Engineer** at **UiPath**, where I manage infrastructure and build DevOps tooling
with Kubernetes, Docker, and Go. Before that I built scalable web applications, machine learning
models, and REST APIs. I like solving real-world problems with a mix of data, cloud, and modern
development practices.
