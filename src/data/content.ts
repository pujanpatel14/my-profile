// ─────────────────────────────────────────────────────────────
// Single source of truth for site content.
// Sourced from Pujan Patel's resume (Jul 2026). Edit this file
// to update copy anywhere on the site — no component edits needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Pujan Patel",
  role: "Information Security Analyst",
  subRole: "VAPT · SIEM Monitoring · Digital Forensics",
  location: "Ahmedabad, Gujarat, India",
  email: "pujanpatel1442003@gmail.com",
  phone: "+91 6354020549",
  github: "https://github.com/pujanpatel14",
  linkedin: "https://www.linkedin.com/in/pujanpatel14/",
  resumeFile: "/Pujan-Patel-Resume.pdf",
  availability: "Open to Analyst / VAPT roles",
  tagline:
    "I assess, investigate, and document — turning raw logs, packets, and disk images into evidence a team can act on.",
  summary:
    "Entry-level Information Security Analyst with hands-on experience in vulnerability assessment, penetration testing workflows, SIEM monitoring, network traffic analysis, and digital forensics. Comfortable across Nmap, OpenVAS, Wazuh, Splunk, Wireshark, Snort, and Suricata — identifying issues, investigating incidents, and supporting threat detection. Also building AI-assisted VAPT and malware-analysis workflows to cut down manual investigation time, on a foundation of web development, API handling, Linux, and networking.",
  focusAreas: [
    "Vulnerability Assessment & Penetration Testing",
    "SIEM Monitoring & Threat Detection",
    "Digital Forensics & Incident Response",
    "AI-Assisted Security Automation",
  ],
};

export const quickFacts = [
  { label: "Current role", value: "VAPT Intern, Selkey Cyber Security" },
  { label: "Education", value: "M.Sc. Cybersecurity & Forensics" },
  { label: "Based in", value: "Ahmedabad, India" },
  { label: "Status", value: "Open to opportunities" },
];

export type SkillCategory = {
  id: string;
  title: string;
  note: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "infosec",
    title: "Information Security",
    note: "Core discipline",
    skills: [
      "Vulnerability Assessment",
      "Penetration Testing Fundamentals",
      "Web Application Security",
      "OWASP Top 10",
      "Security Testing",
      "Incident Response",
      "Threat Detection",
    ],
  },
  {
    id: "tools",
    title: "Security Tools",
    note: "Daily toolkit",
    skills: [
      "Nmap",
      "Burp Suite",
      "OWASP ZAP",
      "Nessus",
      "OpenVAS",
      "SQLMap",
      "Metasploit",
      "Wazuh",
      "Splunk",
      "Wireshark",
      "Snort",
      "Suricata",
      "OSQuery",
      "pfSense",
    ],
  },
  {
    id: "appsec",
    title: "Web & Application Security",
    note: "Testing focus",
    skills: [
      "API Testing",
      "Secure Coding Awareness",
      "Authentication & Authorization Testing",
      "Code Review Fundamentals",
      "HTTP/HTTPS Analysis",
    ],
  },
  {
    id: "dfir",
    title: "Digital Forensics & IR",
    note: "Investigation",
    skills: [
      "Autopsy",
      "Volatility",
      "Sleuth Kit",
      "Foremost",
      "Scalpel",
      "IOC Analysis",
      "Timeline Reconstruction",
    ],
  },
  {
    id: "network",
    title: "Networking",
    note: "Infrastructure layer",
    skills: ["TCP/IP", "DNS", "DHCP", "VPN", "Firewalls", "Routing", "HTTP/HTTPS"],
  },
  {
    id: "os",
    title: "OS & Scripting",
    note: "Platforms",
    skills: ["Linux", "Kali Linux", "Ubuntu", "Windows", "Python (basic)", "Bash"],
  },
  {
    id: "ai",
    title: "AI & Automation",
    note: "Emerging focus",
    skills: [
      "Agentic AI Prompt Engineering",
      "AI-Driven Security Automation",
      "Prompt Design for VAPT & Malware Analysis",
    ],
  },
];

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  current: boolean;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "selkey",
    role: "Vulnerability Assessment & Penetration Testing (VAPT) Intern",
    org: "Selkey Cyber Security Pvt. Ltd.",
    location: "Ahmedabad",
    period: "Jun 2026 — Present",
    current: true,
    points: [
      "Support VAPT engagements across web, API, mobile, network, cloud, and Active Directory environments.",
      "Perform reconnaissance, OSINT, information gathering, and vulnerability analysis to identify weaknesses and support assessment scoping.",
      "Execute security testing activities using Burp Suite, Nmap, OWASP ZAP, Nessus, Wireshark, SQLMap, and Metasploit.",
      "Prepare professional VAPT reports with documented findings, risk observations, and remediation recommendations.",
      "Collaborate with the cybersecurity team on research, technical learning, and responsible disclosure practices while maintaining confidentiality.",
    ],
  },
  {
    id: "greencloud",
    role: "Full-Stack Web Developer Intern",
    org: "Green Cloud ISOFT Pvt. Ltd.",
    location: "Ahmedabad",
    period: "Dec 2023 — Mar 2024",
    current: false,
    points: [
      "Led a team of 4 developers to build a scalable MERN-stack web application, strengthening practical understanding of architecture, APIs, and backend workflows.",
      "Integrated third-party APIs and improved functionality through structured request handling and reusable backend logic.",
      "Improved backend performance by optimizing API workflows and database query handling.",
      "Followed version control and structured development practices for clean code management and maintainable delivery.",
      "Gained exposure to application logic and code-level review practices relevant to secure web application testing.",
    ],
  },
];

export type EducationItem = {
  id: string;
  degree: string;
  school: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    id: "gu",
    degree: "M.Sc. Cybersecurity and Forensics",
    school: "Gujarat University, Ahmedabad",
    period: "2024 — 2026",
    detail: "First Class · CPI 7.0",
  },
  {
    id: "ksv",
    degree: "B.Sc. Computer Science",
    school: "KSV University, Gandhinagar",
    period: "2021 — 2024",
    detail: "First Class with Distinction · CPI 8.7",
  },
];

export type Project = {
  id: string;
  code: string;
  category: "VAPT" | "SOC" | "Network" | "DFIR" | "AI";
  title: string;
  purpose: string;
  points: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "ai-vapt-assistant",
    code: "CASE-01",
    category: "AI",
    title: "AI-Powered VAPT & Malware Analysis Assistant",
    purpose:
      "An AI-driven security assistant that automates recurring vulnerability assessment, penetration testing, and malware-triage tasks.",
    points: [
      "Designed structured prompt workflows to simulate attack scenarios, assist reconnaissance, and flag suspicious behavior.",
      "Built AI-assisted malware analysis workflows to extract indicators of compromise and reduce manual investigation effort.",
      "Applied automation concepts to VAPT, SOC operations, threat detection, and incident-investigation use cases.",
    ],
    stack: ["Agentic AI", "Prompt Engineering", "Python", "VAPT Workflows"],
  },
  {
    id: "siem-lab",
    code: "CASE-02",
    category: "SOC",
    title: "SIEM Implementation & Security Monitoring Lab",
    purpose:
      "A mini SOC environment for centralizing log collection, monitoring, and security event analysis.",
    points: [
      "Built the environment on Wazuh and Splunk to centralize log collection and event analysis.",
      "Detected brute-force attempts, privilege escalation activity, and unauthorized access patterns from logs and alerts.",
      "Tuned detection rules to improve alert quality, reduce false positives, and support faster triage.",
      "Documented incidents with affected assets, indicators, severity, and remediation steps.",
    ],
    stack: ["Wazuh", "Splunk", "Log Analysis", "Detection Engineering"],
  },
  {
    id: "network-traffic-lab",
    code: "CASE-03",
    category: "Network",
    title: "Network Traffic & Web Security Analysis Lab",
    purpose:
      "Packet-level investigation of application and network traffic to surface anomalies and indicators of compromise.",
    points: [
      "Analyzed packet captures in Wireshark to identify suspicious traffic and protocol anomalies.",
      "Investigated HTTP/HTTPS, DNS, and TCP/IP patterns to understand application behavior and detect abnormal communication.",
      "Produced structured analysis reports and a basic incident-response playbook for repeatable investigations.",
    ],
    stack: ["Wireshark", "TCP/IP", "DNS", "HTTP/HTTPS"],
  },
  {
    id: "ids-ips-lab",
    code: "CASE-04",
    category: "Network",
    title: "Firewall & IDS/IPS Monitoring Lab",
    purpose:
      "A controlled lab for tuning intrusion detection rules and visualizing attack trends.",
    points: [
      "Configured Snort and Suricata to monitor traffic and detect suspicious activity via IDS/IPS rules.",
      "Tuned detection rules to improve detection efficiency and reduce alert noise.",
      "Analyzed malicious traffic patterns and visualized attack trends to support investigation.",
    ],
    stack: ["Snort", "Suricata", "IDS/IPS", "Rule Tuning"],
  },
  {
    id: "dfir-lab",
    code: "CASE-05",
    category: "DFIR",
    title: "Digital Forensics & Incident Response Lab",
    purpose:
      "Disk and memory forensics on compromised system artifacts to reconstruct what happened.",
    points: [
      "Conducted disk and memory forensic analysis using Autopsy and Volatility.",
      "Recovered deleted files, analyzed RAM artifacts, and reconstructed attack timelines.",
      "Documented findings in a structured format suitable for technical reporting and case review.",
    ],
    stack: ["Autopsy", "Volatility", "Sleuth Kit", "Timeline Reconstruction"],
  },
];

export const categoryColor: Record<Project["category"], string> = {
  VAPT: "text-sev-high border-sev-high/30 bg-sev-high/10",
  SOC: "text-sev-critical border-sev-critical/30 bg-sev-critical/10",
  Network: "text-sev-low border-sev-low/30 bg-sev-low/10",
  DFIR: "text-sev-medium border-sev-medium/30 bg-sev-medium/10",
  AI: "text-accent border-accent/30 bg-accent/10",
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  year: string;
  note?: string;
};

export const certifications: Certification[] = [
  {
    id: "ai-armory",
    name: "3rd Rank — The AI Armory Bootcamp",
    issuer: "Agentic AI for VAPT & Malware Analysis",
    year: "2026",
    note: "Developed AI prompts for security automation, threat investigation, and simulated attack scenarios.",
  },
  {
    id: "cisco-intro",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: "",
  },
  {
    id: "cisco-eh",
    name: "Ethical Hacker",
    issuer: "Cisco",
    year: "",
  },
  {
    id: "ibm-cyber",
    name: "Cybersecurity Fundamentals",
    issuer: "IBM",
    year: "",
  },
  {
    id: "forage-aws",
    name: "AWS Solutions Architecture Job Simulation",
    issuer: "Forage",
    year: "",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "toolkit", label: "Toolkit" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Case Files" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
