const data = {
    profile: {
        name: "Bhooreddy Gari Hemanth Reddy",
        tagline: "CSE (AI & ML) Student | Full-Stack & AI/ML Developer | DSA Trainer",
        about: "Computer Science and Engineering (Artificial Intelligence & Machine Learning) student with hands-on experience in full-stack development, artificial intelligence, machine learning, REST API development, web automation, and LLM-powered applications.",
        contact: {
            email: "bhemanthreddy65@gmail.com",
            phone: "+91-8341988272",
            linkedin: "https://linkedin.com/in/bhemanthreddy",
            github: "https://github.com/Hemanth8341",
            location: "Hyderabad, Telangana, India"
        }
    },
    education: [
        {
            school: "St. Martin's Engineering College, Hyderabad",
            degree: "B.Tech – Computer Science and Engineering (AI & ML)",
            year: "2023 – 2027",
            score: "CGPA: 8.3 / 10"
        },
        {
            school: "Sri Chaitanya Junior Kalasala",
            degree: "Intermediate – Telangana State Board",
            year: "2023",
            score: "Marks: 975 / 1000"
        },
        {
            school: "Vedha High School",
            degree: "SSC – Secondary School Certificate",
            year: "2021",
            score: "CGPA: 10 / 10"
        }
    ],
    experience: [
        {
            company: "Venura",
            role: "Artificial Intelligence & Machine Learning Intern",
            duration: "May 2026 – June 2026",
            type: "On-site / Hands-on",
            points: [
                "Completed a hands-on internship focused on Artificial Intelligence and Machine Learning using Python.",
                "Worked with practical concepts spanning Machine Learning, Deep Learning, Data Analysis and Visualization, AI model training, and real-world AI applications.",
                "Applied Python-based approaches to understand and implement AI/ML workflows and data-driven solutions.",
                "Strengthened practical understanding of machine learning development and AI application design through project-oriented learning."
            ]
        },
        {
            company: "TechNirman",
            role: "DSA Trainer",
            duration: "Feb 2026 – Mar 2026",
            type: "Training / Mentorship",
            points: [
                "Trained 120+ students in Data Structures and Algorithms using Python through hands-on problem-solving sessions.",
                "Designed and delivered learning material covering arrays,Linked List,stacks, queues,sorting,searching etc..",
                "Guided students in algorithmic problem solving, coding practice, and competitive programming fundamentals."
            ]
        },
        {
            company: "IonCure Tech Pvt. Ltd.",
            role: "Technical Volunteer — Web Automation",
            duration: "Oct 2025",
            type: "Volunteer",
            points: [
                "Automated web data collection workflows using Python, Selenium, and BeautifulSoup.",
                "Developed structured web-scraping workflows to collect and organize data for downstream use.",
                "Worked with database-oriented data handling and structured datasets using MySQL."
            ]
        },
        {
            company: "BlockseBlock",
            role: "Software Engineering Intern (AI/ML)",
            duration: "Aug 2025 – Sep 2025",
            type: "Remote",
            points: [
                "Developed an AI-powered learning platform using Llama 3 through Ollama, FastAPI, and React.",
                "Implemented AI-assisted learning features including automated flashcard and quiz generation.",
                "Applied Retrieval-Augmented Generation concepts for improving contextual responses in AI-assisted learning workflows.",
                "Containerized application components using Docker and Docker Compose for consistent development and deployment environments."
            ]
        }
    ],
    positionsOfResponsibility: [
        {
            role: "WEB MASTER",
            organization: "IEEE Student Branch — St. Martin's Engineering College",
            duration: "2025 – Present",
            points: [
                "Lead technical and web development initiatives for student technical activities and organizational platforms.",
                "Contribute to website development, technical planning, and digital initiatives for the IEEE student community.",
                "Coordinate with team members on technical projects and mentor junior members in software development."
            ]
        }
    ],
    projects: [
        {
            title: "IEEE SMEC — Student Branch Website",
            subtitle: "Official Website",
            category: "Full Stack",
            description: "Designed and developed the official IEEE Student Branch website for St. Martin's Engineering College. Built responsive sections for IEEE societies, team members, events, activities, and student-branch information with a modern IEEE-focused visual design. Implemented interactive UI components, animations, and optimized frontend experiences.",
            tags: ["React.js", "Vite", "JavaScript", "HTML", "CSS", "Responsive Web Design"],
            link: "https://www.ieeesmec.in/",
            github: "https://github.com/Hemanth8341/IEEESMEC"
        },
        {
            title: "CareFlow AI — Hospital Appointment & Patient Flow Platform",
            subtitle: "SaaS Concept",
            category: "AI & Full Stack",
            description: "Developed an MVP SaaS concept for hospitals focused on appointment booking, doctor schedules, patient queues, and hospital patient-flow management. Designed to reduce waiting time and improve queue management. Integrated Hyderabad hospital data collection through web scraping with SQLite/NoSQL storage, designed for future AI waiting-time prediction.",
            tags: ["React.js", "Vite", "Backend APIs", "SQLite/NoSQL", "Web Scraping"],
            link: "#",
            github: "https://github.com/Hemanth8341"
        },
        {
            title: "Smart Learning — AI-Powered Education Platform",
            subtitle: "Local LLM AI App",
            category: "AI / ML & RAG",
            description: "Built an AI-powered smart-learning application using the Llama 3 model through Ollama. Developed an AI-assisted learning workflow to help students interact with educational content and generate study material locally without external commercial LLM API costs.",
            tags: ["Next.js", "Ollama", "Llama 3", "Python", "node.js","AI Workflows"],
            link: "#",
            github: "https://github.com/Hemanth8341/Smart-learning"
        },
        {
            title: "GrowthPilot AI — AI Business Advisory Platform",
            subtitle: "Full-Stack AI Platform",
            category: "AI / ML & RAG",
            description: "Developed a full-stack AI business advisory platform using FastAPI and React. Integrated Llama 3 through Ollama to generate context-aware business insights. Implemented session-based memory for multi-turn conversations and containerized the system using Docker Compose.",
            tags: ["Python", "FastAPI", "React", "Vite", "Llama 3", "Ollama", "Docker", "SQLite", "REST APIs"],
            link: "#",
            github: "https://github.com/Hemanth8341"
        },
        {
            title: "QAssurify Agent — Automated QA Testing Framework",
            subtitle: "Automation Framework",
            category: "Automation & Tools",
            description: "Developed an automated software testing framework covering UI and API testing workflows. Designed modular testing components and configurable execution pipelines using Selenium for browser automation and Docker for isolated testing environments.",
            tags: ["Python", "Django", "Selenium", "REST APIs", "Docker"],
            link: "#",
            github: "https://github.com/Hemanth8341/QAssurify"
        },
        {
            title: "Plagiarism Detection System — Text & Image",
            subtitle: "Computer Vision & NLP",
            category: "AI & ML",
            description: "Developed a Django-based plagiarism detection system for analyzing both text and image content. Implemented NLP-based text preprocessing and LCS similarity analysis, along with OpenCV-based image histogram comparison to identify potential plagiarism.",
            tags: ["Python", "Django", "NLP", "OpenCV", "scikit-learn"],
            link: "#",
            github: "https://github.com/Hemanth8341/Plagiarism"
        },
        {
            title: "Clothing Recommendation System",
            subtitle: "Full-Stack Web App",
            category: "Full Stack",
            description: "Developed a responsive clothing recommendation web application based on user preferences. Implemented preference-based filtering and recommendation workflows through a full-stack web architecture.",
            tags: ["React.js", "Node.js", "Tailwind CSS", "REST APIs"],
            link: "https://clothingrecomendation.netlify.app/",
            github: "https://github.com/Hemanth8341/clothing-Recomendation"
        },
        {
            title: "Nokia Snake Game — Gesture Control using OpenCV",
            subtitle: "Computer Vision & Gesture Recognition",
            category: "Automation & Tools",
            description: "Developed a Nokia-style Snake game with real-time hand gesture controls using MediaPipe and OpenCV. Implemented gesture-based movement, pinch-to-boost functionality, collision detection, scoring, and interactive gameplay using Pygame.",
            tags: ["Python", "OpenCV", "MediaPipe", "Pygame"],
            link: "#",
            github: "https://github.com/Hemanth8341/Snake-Game-using-OpenCv"
        },
        {
            title: "Tic Tac Toe",
            subtitle: "Interactive Game",
            category: "Full Stack",
            description: "Developed a responsive browser-based Tic Tac Toe game with interactive gameplay and game-state handling. Deployed on Vercel.",
            tags: ["HTML", "CSS", "JavaScript", "Vercel"],
            link: "https://tic-tac-toe-65.vercel.app/",
            github: "https://github.com/Hemanth8341/tic-tac-toe"
        },
        {
            title: "Data Visualization & Exploratory Data Analysis",
            subtitle: "Data Science Project",
            category: "AI & ML",
            description: "Developed a collection of data visualization and exploratory analysis workflows using Python. Created multiple visualization techniques using Matplotlib and Seaborn to analyze and communicate patterns in datasets.",
            tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
            link: "#",
            github: "https://github.com/Hemanth8341/Data-Visualization-ML"
        },
        {
            title: "RAG-Based Document AI Assistant",
            subtitle: "LangChain AI App",
            category: "AI / ML & RAG",
            description: "Built a RAG-based document question-answering assistant using FastAPI, LangChain, and LangGraph. Implemented PDF processing, semantic embeddings with SentenceTransformers, FAISS vector search, and Ollama-powered LLM responses with source citations grounded in uploaded documents.",
            tags: ["Python", "FastAPI", "LangChain", "LangGraph", "FAISS", "Ollama", "RAG"],
            link: "#",
            github: "https://github.com/Hemanth8341/Document-AI-Assistant-RAG-"
        }
    ],
    skills: {
        programming: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
        frontend: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Bootstrap", "Responsive Web Design"],
        backend: ["Node.js", "FastAPI", "REST APIs", "Django", "API Development"],
        databases: ["MySQL", "SQLite", "PostgreSQL (Familiar)", "NoSQL Concepts"],
        ai_ml: ["Machine Learning", "Deep Learning", "NLP", "LLM Applications", "RAG", "Prompt Engineering", "Ollama", "Llama 3", "OpenCV", "scikit-learn"],
        data_science: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Analysis", "Exploratory Data Analysis"],
        automation: ["Selenium", "BeautifulSoup", "Web Scraping", "Web Automation"],
        devops: ["Git", "GitHub", "Docker", "Docker Compose", "CI/CD Concepts", "Netlify", "Vercel"],
        core_cs: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "REST Architecture", "Software Engineering Principles", "System Design Fundamentals"]
    },
    additionalStrengths: [
        "Full-Stack Web Application Development",
        "AI/ML Application Development",
        "LLM and Local AI Integration using Ollama",
        "REST API Development",
        "RAG-Based Applications",
        "Data Structures & Algorithms",
        "Web Scraping & Automation",
        "Database Design and Integration",
        "Frontend UI/UX Development",
        "Problem Solving & Competitive Programming",
        "Technical Leadership and Mentoring"
    ],
    achievements: [
        {
            title: "Selected — Smart India Hackathon (SIH) 2025",
            category: "Hackathon",
            desc: "College-Level Selection for Smart India Hackathon 2025."
        },
        {
            title: "2nd Prize — TechNirman Grand Hackathon",
            category: "Hackathon",
            desc: "Secured 2nd Prize at TTPO(TELANGANA TRAINING AND PLACEMENT OFFICER'S ASSOCIATION) organized by T-Hub, Hyderabad."
        },
        {
            title: "Top 9 — Startup India IdeaX PitchFest",
            category: "Startup Competition",
            desc: "Ranked in Top 9 at the national-level startup competition."
        },
        {
            title: "5+ National-Level Hackathons",
            category: "Competitions",
            desc: "Participated in 5+ national-level hackathons across AI, full-stack, and product innovation tracks."
        },
        {
            title: "Technical Project Leadership",
            category: "Leadership",
            desc: "Led and contributed to multiple academic and real-world software projects spanning AI/ML, full-stack, and web automation."
        }
    ],
    certifications: [
        {
            title: "NPTEL Certificate",
            issuer: "NPTEL",
            desc: "Data Structures and Algorithms Using Java"
        },
        {
            title: "HackerRank Certificates",
            issuer: "HackerRank",
            desc: "Java & Python Certified"
        },
        {
            title: "Introduction to Data Science",
            issuer: "Cisco Networking Academy",
            desc: "Foundational Data Science & Analytics"
        },
        {
            title: "Generative AI Studio",
            issuer: "Google",
            desc: "Generative AI & LLM Fundamentals"
        },
        {
            title: "AI & ML Internship Certificate",
            issuer: "Venura",
            desc: "Practical Artificial Intelligence & Machine Learning"
        }
    ]
};

module.exports = data;
