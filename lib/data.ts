// ============================================================
// lib/data.ts — SINGLE SOURCE OF TRUTH
// Every piece of text on the site comes from here.
// Content synced with his most final CV (5 Dec 2026) + LinkedIn export
// Rule: to update the site, edit ONLY this file.
// ============================================================

export const profile = {
  name: "Gazi Shaharabi Anwar Tuhin",
  shortName: "Shaharabi Tuhin",
  titles: [
    "Computer Engineer",
    "AI & ML Researcher",
    "Software Developer",
    "Teaching Assistant",
    "IT Support",
    "UI/UX & Product Designer",
  ],
  tagline:
    "Building AI systems that go from research paper to working product.",
  about:
    "I'm interested in AI engineering and machine learning research, with three published papers and more research in progress. I've built and led several AI projects — from a healthcare chatbot to edge-device diagnostic tools — and I enjoy turning research ideas into working systems. Experienced in leading teams & managing projects end to end.",
  location: "Agrabad Access Road, Chattogram, Bangladesh",
  // Photo: the conference photo you provided (IEEE event, Vice Chairperson badge).
  // File lives at public/profile.webp — replace that file to change the photo.
  photo: "/profile.webp",
  photoAlt: "Gazi Shaharabi Anwar Tuhin",
  email: "shaharabituhin@gmail.com",
  website: "https://www.stuhin.tech",
  github: "https://github.com/ShaharabiTuhin",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/ShaharabiTuhin",
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/shaharabi/",
    },
    {
      label: "Facebook",
      icon: "facebook",
      href: "https://www.facebook.com/Shaharabi.Tuhin.official",
    },
    {
      label: "Google Scholar",
      icon: "scholar",
      href: "https://scholar.google.com/citations?user=u1M6FsgAAAAJ",
    },
    {
      label: "ResearchGate",
      icon: "researchgate",
      href: "https://www.researchgate.net/profile/Gazi-Shaharabi-Anwar-Tuhin",
    },
    {
      label: "ORCiD",
      icon: "orcid",
      href: "https://orcid.org/0009-0000-7030-9482",
    },
    { label: "Website", icon: "website", href: "https://www.stuhin.tech" },
  ] as const,
  stats: [
    { value: "3", label: "Published papers" },
    { value: "12+", label: "AI & software projects" },
    { value: "11+", label: "Leadership roles" },
    { value: "17", label: "Certifications" },
  ],
};

// ---------------- Education (MISSING in old site) ----------------
export const education = [
  {
    degree: "BSc. Engineering in Computer Science and Engineering (CSE)",
    school: "International Islamic University Chittagong (IIUC)",
    period: "Jan 2023 – Dec 2026",
    result: "CGPA 3.32 (out of 4.00)",
  },
  {
    degree: "Higher Secondary Certificate (HSC) — Science",
    school: "Bangladesh Navy School and College, Chattogram",
    period: "Jun 2019 – Feb 2022",
    result: "GPA 4.67 (out of 5.00)",
  },
  {
    degree: "Secondary School Certificate (Dakhil) — Science",
    school: "Patenga Islamia Fazil (Degree) Madrasah",
    period: "Jan 2010 – Feb 2019",
    result: "GPA 5.00 (out of 5.00)",
  },
];

// ---------------- Publications (separate from projects!) ----------------
// DOI links open the publisher's record for each paper.
export const publications = [
  {
    title: "LMFNet: A Lightweight Multimodal Fusion Network for Early Chronic Disease Detection on Edge Devices",
    venue: "IEEE International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN 2026)",
    status: "Published",
    date: "2026",
    tags: ["Multimodal Fusion", "Edge AI", "Healthcare"],
    link: "https://doi.org/10.1109/qpain69676.2026.11546626",
  },
  {
    title: "KG-Sepsis: Knowledge-Guided Temporal Graph Neural Networks for Early Sepsis Prediction in ICU",
    venue: "IEEE International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN 2026)",
    status: "Published",
    date: "2026",
    tags: ["Graph Neural Networks", "Temporal Modelling", "Healthcare"],
    link: "https://doi.org/10.1109/qpain69676.2026.11546025",
  },
  {
    title: "Reliable Dengue Screening with Confidence-Based Referral from Routine Blood Tests",
    venue: "2026 IEEE International Conference on Biomedical Engineering, Computer and Information Technology for Health (BECITHCON)",
    status: "Published",
    date: "24 August 2026",
    tags: ["Dengue Screening", "Clinical Decision Support", "Healthcare"],
    link: undefined as string | undefined,
  },
  {
    title: "Attention- and Spline-Augmented Ordinal Deep Learning for Automatic Kellgren–Lawrence Grading of Knee Osteoarthritis",
    venue: "29th IEEE International Conference on Computer and Information Technology (IEEE ICCIT 2026)",
    status: "Scheduled",
    date: "20 December 2026",
    tags: ["Deep Learning", "Medical Imaging", "Osteoarthritis"],
    link: undefined as string | undefined,
  },
  {
    title: "Service-Deficit-Guided PPO for Fair and Explainable 5G Radio Resource Allocation",
    venue: "29th IEEE International Conference on Computer and Information Technology (IEEE ICCIT 2026)",
    status: "Scheduled",
    date: "20 December 2026",
    tags: ["Reinforcement Learning", "5G", "Explainable AI"],
    link: undefined as string | undefined,
  },
  {
    title: "Reduced Wearable Protocols for Parkinson’s Disease Classification Under Site Shift: A Participant-Disjoint Evaluation of WearGait-PD",
    venue: "29th IEEE International Conference on Computer and Information Technology (IEEE ICCIT 2026)",
    status: "Scheduled",
    date: "20 December 2026",
    tags: ["Parkinson’s Disease", "Wearables", "Machine Learning"],
    link: undefined as string | undefined,
  },
  {
    title: "Explainable Machine Learning for Parkinson’s Disease Screening Using Smartwatch and Questionnaire Data",
    venue: "ICEEICT 2027 — 7th International Conference on Electrical Engineering and Information & Communication Technology",
    status: "Submitted · under review",
    date: "28–30 January 2027",
    tags: ["Parkinson’s Disease", "Explainable AI", "Wearables"],
    link: undefined as string | undefined,
  },
];

// ---------------- Projects (old site had only 4 of 7) ----------------
export const projects = [
  {
    name: "TechShop BD — Tech E-commerce",
    period: "Nov 2026 – Dec 2026",
    desc: "Full-stack Bangladesh tech shop modelled on Star Tech & Ryans: cart, wishlist, compare, COD checkout, order history, admin dashboard, and a Gemini-powered AI PC Builder validated against live stock and budget.",
    tags: ["React", "Express", "MongoDB", "Firebase Auth", "Gemini API"],
    links: [{ label: "Live Demo", href: "https://techshop-psi-wine.vercel.app" }],
    preview: "https://s0.wp.com/mshots/v1/https%3A%2F%2Ftechshop-psi-wine.vercel.app?w=900",
  },
  {
    name: "PUC Cover Page Generator",
    period: "2026",
    desc: "Full-stack cover page generator for Premier University students: 4 cover types, live A4 preview, PDF/JPG export and PDF merge, guest mode, saved covers, and an admin panel — 178 teachers and 437 courses from the official site.",
    tags: ["React", "Express", "MongoDB", "PDF Export"],
    links: [
      { label: "Live Demo", href: "https://puc-cover.vercel.app" },
      { label: "Code", href: "https://github.com/ShaharabiTuhin/puc-cover" },
    ],
    preview: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fpuc-cover.vercel.app?w=900",
  },
  {
    name: "USTC Cover Page Generator",
    period: "2026",
    desc: "The same generator for USTC students: 4 cover types, Classic + Premium templates, live A4 preview, PDF/JPG export and merge, guest mode, saved covers and an admin panel — 48 teachers, 588 courses, 10 departments.",
    tags: ["React", "Express", "MongoDB", "PDF Export"],
    links: [
      { label: "Live Demo", href: "https://ustccover.vercel.app" },
      { label: "Code", href: "https://github.com/ShaharabiTuhin/ustc-cover" },
    ],
    preview: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fustccover.vercel.app?w=900",
  },
  {
    name: "DermaScan AI — Skin Lesion Screening",
    period: "Dec 2026",
    desc: "Preliminary skin-lesion screening web app: a Hugging Face Vision Transformer scores 7 HAM10000 categories, with honest-ML design (limitations surfaced, never hidden), 3-layer upload validation, in-memory processing and rate limiting.",
    tags: ["Flask", "Vision Transformer", "Hugging Face", "Python"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/dermascan-ai" }],
  },
  {
    name: "Generative AI ChatBot",
    period: "Jan 2026 – Apr 2026",
    desc: "A document-aware healthcare chatbot with retrieval, OCR and a FastAPI backend — ask questions over your own documents and get grounded answers.",
    tags: ["RAG", "OCR", "FastAPI", "FAISS", "LangChain", "LangSmith"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/Ai-Ml-ChatBot" }],
  },
  {
    name: "Graph Algorithm Visualizer",
    period: "Nov 2026",
    desc: "Interactive BFS/DFS visualizer: draw a graph with the mouse, then step through the traversal with a live queue/stack, visit order, and a plain-English explanation of every step. Zero dependencies, unit-tested.",
    tags: ["JavaScript", "HTML5 Canvas", "BFS/DFS", "Algorithms"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/graph-algorithm-visualizer" }],
  },
  {
    name: "ZeroG Ignis — NASA Space Apps",
    period: "2026",
    desc: "Interactive AI-powered 3D dashboard for astronaut fire safety, built for the NASA Space Apps Challenge 2026 “Flame in Freefall”. Uses the Gemini API to turn dense microgravity combustion data into a real-time 3D comparison of flame behaviour in microgravity vs Earth gravity.",
    tags: ["Gemini API", "3D Visualisation", "NASA Space Apps", "Live Demo"],
    links: [
      { label: "Live Demo", href: "https://zerog-ignis.vercel.app/" },
      { label: "Code", href: "https://github.com/ShaharabiTuhin/ZeroG-Ignis" },
    ],
    preview: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fzerog-ignis.vercel.app?w=900",
  },
  {
    name: "Deadlock Detection Simulator",
    period: "2025",
    desc: "Operating-system deadlock detection simulator with a live web demo — visualises resource allocation and deadlock states.",
    tags: ["Operating Systems", "JavaScript", "Live Demo"],
    links: [
      { label: "Live Demo", href: "https://deadlock-os.netlify.app/" },
      { label: "Code", href: "https://github.com/ShaharabiTuhin/Deadlock-Detection-Simulator" },
    ],
    preview: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fdeadlock-os.netlify.app?w=900",
  },
  {
    name: "Smart Transit — OOP Project",
    period: "Jul 2023 – Dec 2023",
    desc: "A futuristic transport management system built with C++ and OOP principles. Won 1st Runner-up at the Bangabandhu Innovation Fair 2024 project showcasing.",
    tags: ["C++", "OOP", "Award-winning"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/Smart_Transit" }],
  },
];

// ---------------- Skills ----------------
// COMPLETE skill set: CV key skills + every technology evidenced in his
// GitHub repos (Python/Flask/OpenCV in Ai-Ml-ChatBot & AI-ML-Learning,
// MERN in BookStore, OpenGL in Computer_Graphics-Final, Figma in EDGE-UX).
export const skillGroups = [
  {
    title: "AI & Research",
    span: "md:col-span-2",
    accent: true,
    note: "Claude and OpenAI Codex are part of my daily engineering workflow.",
    items: ["AI/ML Research", "Generative AI", "RAG", "Graph Neural Networks", "Edge AI", "LangChain", "FAISS", "LangSmith", "OCR", "Prompt Engineering"],
  },
  {
    title: "Data Science & ML Tools",
    span: "md:col-span-2",
    items: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "OpenCV", "Jupyter Notebook", "Kaggle"],
  },
  {
    title: "Frontend & UI",
    span: "md:col-span-2",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Vite"],
  },
  { title: "Backend & DB", items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "FastAPI", "Flask", "REST API"] },
  { title: "Design", items: ["UI/UX Design", "Figma", "Adobe Illustrator", "Graphics Design", "Logo Design"] },
  { title: "IT Support & Operations", span: "md:col-span-2", items: ["LAN/WAN Networking", "VLAN", "DHCP", "DNS", "PABX / IP-PBX", "CCTV & NVR", "Biometric Attendance", "ERP Support", "CAD Support (Gerber, Lectra)", "Active Directory", "Group Policy (GPO)", "Cybersecurity", "Data Backup & Recovery", "L1/L2 Support"] },
  { title: "Languages & Tools", items: ["C", "C++", "Python", "Git", "GitHub", "n8n", "Vercel", "Claude", "OpenAI Codex"] },
];

// ---------------- More projects (verified from his GitHub, Nov 2026) ----------------
export const moreProjects = [
  {
    name: "BookStore — MERN Stack",
    desc: "Full-stack book management app: CRUD, table/card views, real-time notifications, glassmorphism UI. React + Vite frontend, Node/Express + MongoDB Atlas backend.",
    tags: ["MERN", "React", "MongoDB", "Express"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/BookStore-MERN-Stack" }],
  },
  {
    name: "AI/ML Learning & OpenCV Car Detection",
    desc: "Data-science notebook series (NumPy, Pandas, Matplotlib, Seaborn) plus an OpenCV script that detects and counts cars in video.",
    tags: ["Python", "OpenCV", "Pandas", "Jupyter"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/AI-ML-Learning" }],
  },
  {
    name: "AI Background Remover",
    desc: "Web app that removes image backgrounds with AI — Flask backend powered by the rembg library, with a simple upload interface.",
    tags: ["Flask", "Python", "AI"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/Image-Bg-remover" }],
  },
  {
    name: "EDGE-UX — Figma Design Portfolio",
    desc: "UX designs in Figma: an e-commerce admin dashboard and a rent-a-car app, created under the EDGE program.",
    tags: ["Figma", "UI/UX"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/EDGE-UX" }],
  },
  {
    name: "Computer Graphics — OpenGL Simulation",
    desc: "3D computer-graphics simulation in C++ with OpenGL, GLFW and GLAD.",
    tags: ["C++", "OpenGL", "3D"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/Computer_Graphics-Final" }],
  },
  {
    name: "Employee Management System (EMS)",
    desc: "Employee records system built on a Linked List data structure — add, search, update and delete with manual memory management.",
    tags: ["Data Structures", "Linked List", "C++"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/Data_Structure_EMS" }],
  },
  {
    name: "The N-Queen Game",
    desc: "An interactive game built around the classic N-Queen backtracking algorithm, turning an algorithms-course problem into something you can play.",
    tags: ["Algorithms", "Backtracking"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/N-Queen-Algorithm-Iterative-Game" }],
  },
  {
    name: "IAMS — Institute Management System",
    desc: "First-semester final project in C: institute information system managing admin, student and teacher records.",
    tags: ["C", "File Handling"],
    links: [{ label: "Code", href: "https://github.com/ShaharabiTuhin/IAMS" }],
  },
];

// Key skills straight from the CV (soft + hard mix recruiters scan for)
export const coreCompetencies = [
  "Research (AI/ML)", "Team Leading", "Hosting & Presenting", "Problem Solving",
  "Front-End Development", "UI/UX Design", "Graphics Design", "C/C++",
];

// ---------------- Professional experience ----------------
export const experience = [
  {
    org: "International Islamic University Chittagong (IIUC)",
    role: "Undergraduate Teaching Assistant",
    date: "Aug 2026 – Present",
    points: [
      "Teaching Assistant for CSE-4750: Technical Writing & Presentation, Department of CSE, IIUC (Autumn 2026)",
      "Supporting undergraduate students with technical writing, documentation, and presentation skills",
    ],
  },
  {
    org: "Youth School for Social Entrepreneurs (YSSE) — Virtual",
    role: "Marketing & PR Department",
    date: "Mar 2023 – Nov 2024",
    points: [
      "Associate (May 2024 – Nov 2024) — Associate of the Month, June 2024",
      "Jr. Associate (Dec 2023 – May 2024) — Best Contributor of the Month, January 2024",
      "Management Trainee (Aug 2023 – Dec 2023) — Management Trainee of the Month, October 2023",
      "Intern (Mar 2023 – Aug 2023) — Intern of the Month, May; Best Intern of the MPR Department, 8th Batch; received a Recommendation Letter from the President",
      "Also completed a 4-month virtual internship in AI/ML with project-based experience",
    ],
  },
];

// ---------------- Leadership (old site showed only 4 of 11) ----------------
export const leadership = [
  { org: "IEEE Computational Intelligence Society, IIUC Student Branch Chapter", role: "Founding Chairperson", date: "Jul 2026 – Present", note: "Chapter officially established 1 July 2026." },
  { org: "IEEE Computer Society, IIUC Student Branch Chapter", role: "Vice Chairperson (Technical)", date: "Jul 2023 – Present", note: "Earlier: Assistant Graphic Designer → Lead Graphic Designer → General Secretary." },
  { org: "IEEE IIUC Student Branch", role: "Vice Chairperson (Admin)", date: "Nov 2024 – Present", note: "Earlier: Membership Executive → Webmaster." },
  { org: "IEEE Computer Society Bangladesh Chapter Secretariat", role: "Research Team Coordinator", date: "May 2025 – Mar 2026" },
  { org: "IEEE Global Roles", role: "IEEEXtreme Proctor · IEEE Day Global Ambassador", date: "2026" },
  { org: "Hult Prize at IIUC", role: "Head of IT & Media", date: "Oct 2025 – Present", note: "Earlier: Head of Creative & Design Department." },
  { org: "IIUC Cyber Security Club", role: "Public Relations Secretary", date: "May 2026 – Present" },
  { org: "IIUC Developers & Entrepreneurs Society (IIUC DES)", role: "Operation and Organising Secretary", date: "Jan 2026 – Present" },
  { org: "IIUC Competitive Programming Society (IIUC CPS)", role: "Creative & UI/UX Designer", date: "Feb 2024 – Present", note: "Earlier: Assistant Design Secretary → Assistant Creative & UI/UX Designer." },
  { org: "IEEE Robotics and Automation Society, IIUC Student Branch Chapter", role: "Graphic Designer", date: "Aug 2023 – Sep 2024" },
  { org: "Bangladesh National Cadet Corps (BNCC)", role: "Cadet, Naval Wing", date: "Jul 2019 – Aug 2021", note: "Two years of military training, including a flotilla camping exercise." },
  { org: "Ek Takay Shikkha", role: "Volunteer", date: "Feb 2019 – Aug 2021" },
];

// ---------------- Certifications (MISSING in old site) ----------------
// ⚠️ Verify the exact issuer wording of the first three on your certificates before publishing.
export const certifications = [
  "EDGE (Enhancing Digital Government and Economy) Program — Machine Learning & UX Design, ICT Division / Bangladesh Computer Council",
  "Complete Research Training: From Zero to Publication — Bangladesh Advanced Research Training Center (BARTC), Aug 2025",
  "Learn AI, ML & Generative AI with Experts — IEEE CS IIUC SBC, 2024 (89.50%, 100% attendance)",
  "Machine Learning with Python",
  "Communication Secrets",
  "AI+ Prompt Engineer™ (Level 1) — AI CERTs™",
  "Galactic Problem Solver Certificate — 2024 NASA International Space Apps Challenge",
  "Certified Researcher — CITI Program (Data or Specimens Only Research)",
  "Data Annotator Certificate (Image & Text) — INTRA-UNI DATATHON, Dept. of CSE, IIUC",
  "Marketing & Public Relations Virtual Internship — YSSE (4 months)",
  "Milestone Achievement Certificate — Revenue to Rewards Program, Banglalink App",
  "Leadership and Management Mastery Certificate — LEAD Academy",
  "Volunteerism: Connect, Engage & Develop Certificate — LEAD Academy",
  "Certificate in Computer Application — National Youth Training Academy (NYTA), Dhaka, 2019",
  "Competitive Programming Bootcamp, Autumn 2023 — IIUC Competitive Programming Society",
  "AgentX AI Prompting Competition Organiser — NetCom Learning Bangladesh",
  "Core Organiser, IEEE EPIC 2026 — IEEE IIUC Student Branch",
];

// ---------------- Achievements (MISSING in old site) ----------------
export const achievements = [
  { title: "Best IEEE CS BDC Secretariat Volunteer Award 2025", detail: "IEEE Computer Society Bangladesh Chapter Annual General Meeting" },
  { title: "Best Executive Award", detail: "IEEE IIUC Student Branch Annual General Meeting" },
  { title: "Best Performer Award", detail: "RoverX Event, IEEE IIUC Student Branch" },
  { title: "1st Runner-up", detail: "“Smart Transit” Project Showcasing, Bangabandhu Innovation Fair 2024" },
  { title: "2nd Runner-up (Team)", detail: "Chatgaiya Idea Contest Season 1, Chittagong Live — among 403 teams" },
  { title: "Champion", detail: "On-site Team Competitive Programming Contest, IIUC CPS" },
  { title: "1st Runner-up", detail: "Blog Writing Contest 2025, IIUC Cyber Security Club" },
  { title: "1st Runner-up", detail: "SecWrite Contest 2026, IIUC CSC" },
  { title: "Merit Award", detail: "Writing Competition, Hikmah, 2025" },
  { title: "Best C++ Project Award", detail: "Object Oriented Programming course" },
  { title: "ISSB Participant (Twice)", detail: "Bangladesh Armed Forces officer selection — cleared preliminary screening both times" },
];

// References: NAMES + TITLES ONLY on a public website.
// ❌ Never publish referees' phone numbers or your date of birth on the open web.
export const references = [
  { name: "Prof. Mohammed Shamsul Alam", title: "Professor, Dept. of CSE, IIUC" },
  { name: "Jamil As-Ad", title: "Assistant Professor, Dept. of CSE, IIUC" },
  { name: "Rayhanuzzaman", title: "Lecturer, Dept. of CSE, IIUC" },
];
