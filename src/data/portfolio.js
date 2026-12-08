/**
 * Single source of truth for all portfolio copy, waypoints, spatial coordinates,
 * and external links. Consumed by both the 3D scene clusters and the semantic
 * HTML overlay / 2D fallback renderer.
 */

export const WAYPOINTS = [
  {
    id: 'hero',
    label: 'Overview',
    band: [0.0, 0.15],
    cameraPos: [0, 0, 18],
    lookAt: [0, 0, 0]
  },
  {
    id: 'patch',
    label: 'Incident lab',
    band: [0.15, 0.28],
    cameraPos: [2, -1, 10],
    lookAt: [1.5, -0.8, 2]
  },
  {
    id: 'projects',
    label: 'Projects',
    band: [0.28, 0.48],
    cameraPos: [-8, 2, 0],
    lookAt: [-8, 1.5, -5]
  },
  {
    id: 'experience',
    label: 'Experience',
    band: [0.48, 0.66],
    cameraPos: [7, -2, -12],
    lookAt: [6.5, -2, -17]
  },
  {
    id: 'focus',
    label: 'Focus Areas',
    band: [0.66, 0.80],
    cameraPos: [0, 4, -24],
    lookAt: [0, 3.6, -29]
  },
  {
    id: 'education',
    label: 'Education',
    band: [0.80, 0.90],
    cameraPos: [-5, -1, -34],
    lookAt: [-5, -1.2, -39]
  },
  {
    id: 'contact',
    label: 'Contact',
    band: [0.90, 1.0],
    cameraPos: [0, 0, -44],
    lookAt: [0, 0, -52]
  }
];

export const PORTFOLIO_DATA = {
  hero: {
    name: 'Shivprasad Gudimella',
    subtitle: 'I find the weak points in applications before attackers do.',
    roleNote: 'Final-year Cybersecurity Engineering · University of Mumbai'
  },

  patch: {
    title: 'Which host would you isolate?',
    summary:
      'One of three hosts is communicating outside its expected baseline. Compare the sample logs, then make a containment decision.',
    statusUnpatched: 'Investigation open',
    statusPatched: 'Incident contained'
  },

  projects: [
    {
      id: 'web-vuln-scanner',
      index: '01',
      title: 'OBSCURE · Web Vulnerability Scanner',
      artifactLabel: '3D scanning ring',
      shortDesc: 'Enterprise-grade vulnerability scanner built for Indian SMBs.',
      description:
        'Designed and engineered an automated web application security scanner tailored for Indian small and medium businesses. Performs reconnaissance, header and TLS posture checks, injection surface probing, and prioritized remediation reporting without enterprise licensing overhead. The desktop interface includes live logs, session history, and PDF and JSON reports. Findings combine NVD/CVE enrichment with India-focused compliance mapping.',
      stack: ['Python', 'OWASP Top 10', 'Automated Recon', 'Remediation Reporting'],
      links: [{ label: 'GitHub Repository', url: 'https://github.com/shivprasad-gudimella/OBSCURE' }]
    },
    {
      id: 'stocksage',
      index: '02',
      title: 'StockSage',
      artifactLabel: '3D ascending signal lattice',
      shortDesc:
        'Full-stack Indian stock screening and forecasting platform combining technical indicators, ML models (MLP/XGBoost/LSTM), and LLM-generated financial summaries.',
      description:
        'Full-stack Indian equity screening and forecasting platform uniting classical technical indicators with multi-model ML forecasting (MLP, XGBoost, LSTM) and LLM-generated financial summaries. Built with a Django REST backend, PostgreSQL persistence, and a React frontend.',
      stack: ['Django', 'PostgreSQL', 'React', 'MLP / XGBoost / LSTM', 'LLM Summaries'],
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/shivprasad-gudimella/StockSage'
        }
      ]
    },
    {
      id: 'openwhoop',
      index: '03',
      title: 'OpenWhoop',
      shortDesc: 'Bluetooth protocol research on wearable devices.',
      description: 'Analyzed Bluetooth Low Energy packet streams from WHOOP 4.0 and Fireblott devices and reconstructed how the devices encode their data.',
      stack: ['Bluetooth Low Energy', 'Protocol analysis'],
      links: [{ label: 'GitHub Repository', url: 'https://github.com/shivprasad-gudimella/OpenWhoop' }]
    }
  ],

  experience: [
    {
      id: 'airzac',
      org: 'Airzac Ltd.',
      role: 'Cybersecurity intern · Feb–Jul 2025',
      detail:
        'Conducted hands-on vulnerability assessments, attack-surface mapping, and security hardening across production web applications. Used Burp Suite for manual and automated DAST, documented evidence for remediation, and contributed to assessments of AI and chatbot applications.'
    },
    {
      id: 'learnsmasher',
      org: 'LearnSmasher EduTech LLP',
      role: 'Cybersecurity intern · Jan–Feb 2024',
      detail:
        'Developed Python utilities for hashing, password-strength analysis, and network reconnaissance with Nmap.'
    },
    {
      id: 'simulations',
      org: 'Deloitte Australia & Mastercard',
      role: 'Virtual job simulations',
      detail:
        'Completed structured cyber threat analysis, phishing defense, and incident response simulations modeled on enterprise security teams.'
    }
  ],

  notebooks: [
    {
      category: 'Disclosures',
      id: 'note-sql-injection',
      indexTitle: 'SQL injection',
      status: 'Remediation observed',
      title: 'SQL injection in a live web application',
      detail: 'Parameter fuzzing revealed an input validation bypass that allowed SQL injection. I reported the finding and later observed remediation.'
    },
    {
      category: 'Disclosures',
      id: 'note-stack-trace',
      indexTitle: 'Stack trace exposure',
      status: 'Reported to vendor',
      title: 'Information disclosure in an ASP.NET stack trace',
      detail: 'I found that essenvision.beehivehcm.com exposed an ASP.NET stack trace and reported the information disclosure to the vendor. I classified it as a security misconfiguration under OWASP Top 10 (2021), A05.'
    },
    {
      category: 'Disclosures',
      id: 'note-otp-rate-limiting',
      indexTitle: 'OTP rate limiting',
      status: 'Vendor confirmed',
      title: 'OTP rate limiting',
      detail: 'I reported a rate-limiting vulnerability in the one-time password flow of a tournament-management application. The vendor confirmed the finding and is working on a fix.'
    },
    {
      category: 'Disclosures',
      id: 'note-access-control',
      indexTitle: 'Web & API access control',
      status: 'Reported to vendor',
      title: 'Web & API access control',
      detail: 'I reported broken access control and unauthorized price changes on an e-commerce platform and recorded video evidence to support remediation.'
    },
    { category: 'Labs', title: 'TryHackMe fieldwork', detail: 'The résumé records 48+ completed labs and a top 7% ranking, covering OSINT, privilege escalation, and CTFs.', url: 'https://tryhackme.com/p/G.Shivprasad', link: 'View lab profile' },
    { category: 'Labs', title: 'AWS cloud security', detail: 'Completed hands-on Cybr labs covering IAM, S3, secrets, enumeration, and temporary credentials through STS.' },
    { category: 'Labs', title: 'Malware analysis', detail: 'A collection of security research notes and malware analysis work.', url: 'https://github.com/shivprasad-gudimella/MalwareAnalysis', link: 'Open research repository' },
    { category: 'Labs', title: 'Offensive labs', detail: 'A collection of completed Proving Grounds Play lab work.', url: 'https://github.com/shivprasad-gudimella/OffSec-Proving-Grounds-Play', link: 'Open lab repository' }
  ],

  focusAreas: [
    {
      id: 'vapt',
      title: 'VAPT',
      detail: 'Web, API, and network vulnerability assessment & penetration testing.'
    },
    {
      id: 'bug-bounty',
      title: 'Bug Bounty',
      detail: 'Systematic target recon, logic flaw discovery, and responsible disclosure.'
    },
    {
      id: 'ml-security',
      title: 'ML in Security',
      detail: 'Applying machine learning and VLMs to anomaly detection and automated pipelines.'
    },
    {
      id: 'cloud-security',
      title: 'Cloud Security (AWS)',
      detail: 'IAM least-privilege, workload isolation, and infrastructure posture hardening.'
    }
  ],

  education: {
    degree: 'B.E. Cybersecurity Engineering',
    institution: 'Yadavrao Tasgaonkar College of Engineering and Management',
    university: 'University of Mumbai',
    status: 'Final-year undergraduate'
  },

  contact: {
    heading: 'Establish a direct channel',
    note: 'Open to cybersecurity engineering roles and internships, VAPT engagements, and security research collaborations.',
    links: [
      {
        label: 'Email',
        handle: 'shivprasadgudimella1@gmail.com',
        url: 'mailto:shivprasadgudimella1@gmail.com'
      },
      {
        label: 'Phone',
        handle: '+91 7045525969',
        url: 'tel:+917045525969'
      },
      {
        label: 'GitHub',
        handle: 'github.com/shivprasad-gudimella',
        url: 'https://github.com/shivprasad-gudimella'
      },
      {
        label: 'LinkedIn',
        handle: 'linkedin.com/in/shivprasadgudimella07',
        url: 'https://linkedin.com/in/shivprasadgudimella07'
      }
    ]
  }
};
