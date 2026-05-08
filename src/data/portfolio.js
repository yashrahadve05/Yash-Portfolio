
export const portfolioData = {
    personalInfo: {
        name: "Yash Kumar Rahadve",
        title: "Full Stack Developer | Generative & Agentic AI Enthusiast",
        email: "yashrahadve05@gmail.com",
        location: "Bhopal, India",
        phone: "+91 6263955253",
        socials: {
            github: "https://github.com/yashrahadve05",
            linkedin: "https://www.linkedin.com/in/yashrahadve/",
            twitter: "https://x.com/Yashrahadve05",
            leetcode: "https://leetcode.com/u/yashkumar05/",
            // hackerearth: "https://www.hackerearth.com/@yash/",
        },
        bio: "Hey, I'm Yash Kumar Rahadve, a Computer Science student and Full-Stack Developer focused on building scalable, end-to-end applications with clean architecture and real-world usability. I work across modern frontend technologies, backend systems, APIs, databases, and cloud-ready infrastructure to build production-oriented products. \n\n I'm interested in working with software engineering and Generative AI, AI workflows, and emerging Agentic AI systems. I'm interested in building intelligent applications that can automate, assist, and improve user experiences through AI-driven capabilities. \n\n I'm focused on strengthening my expertise in full-stack engineering and AI-Powered Product Development while preparing for opportunities in software engineering and applied AI roles.",
        tagline: "Always curious to learn and build something impactful!",
        flipWords: ["Full Stack Developer", "Generative AI Engineer", "Agentic Developer"],
    },
    skills: {
        languages: [
            "Javascript", "Python", "C++"
        ],
        development: [
            "ReactJS", "Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "Webhooks", "Dynamic Routing", "Tailwind CSS", "Material UI", "TypeScript"
        ],
        generativeAI: [
            "LangChain", "CrewAI", "OpenAI API", "Gemini API/SDK", "RAG Pipelines"
        ],
        tools: [
            "Git/GitHub", "Linux", "REST API", "Docker", "Gemini API/SDK", "Prompt Engineering",
        ],
    },
    experience: [
        {
            id: 1,
            role: "Full Stack Developer Intern",
            company: "Edunet Foundation (EY GDS & AICTE Collaboration) · Remote",
            period: "Jan 2025 - Feb 2025",
            description: "Completed industry-aligned internship under the Next Gen Employability Program, focused on building modern web applications using the MERN stack. Gained hands-on experience through mentorship, milestone-driven development, and real-world project implementation, culminating in a final project presentation before industry experts.",
            achievements: [
                "Engineered a real-time collaborative document editor enabling concurrent multi-user editing with low-latency synchronization.",
                "Implemented WebSocket-based communication using Socket.io to establish bidirectional, real-time data flow between clients and server.",
                "Designed a responsive and dynamic frontend using React and a rich text editor, supporting live content updates and formatting.",
                "Built scalable backend services to manage concurrent user interactions and ensure data consistency across sessions.",
                "Worked under structured mentorship with weekly milestones, incorporating feedback and iterative improvements throughout the development lifecycle.",
                "Presented the final project to industry experts, demonstrating problem-solving approach, system design, and implementation strategy.",
            ],
        },
        {
            id: 2,
            role: "Freelance Full Stack Developer",
            company: "Self-Employed \u00B7 Remote",
            period: "2024 - Present",
            description: "Building full-stack web applications for clients across various domains, including e-commerce, content management, and productivity tools. Focused on delivering end-to-end solutions from frontend design to backend development and deployment.",
            achievements: [
                {
                    title: "Current Focus",
                    items: [
                        "Building Full Stack AI SaaS products with agentic capabilities",
                        "Designing and implementing AI agents that can autonomously perform complex tasks using LLMs and tool use",
                        "Delivering full-stack AI SaaS products from architecture to deployment",
                    ]
                },
                {
                    title: "Background (Condensed)",
                    items: [
                        "Strong foundation in frontend and full-stack engineering",
                        "Experience with data pipelines, analytics systems, and ML model lifecycles",
                        "Progressed from UI \u2192 systems \u2192 applied AI under real-world constraints",
                    ]
                }
            ],
        },
    ],
    projects: [
        {
            id: 1,
            title: "AI Resume Builder",
            category: "Full Stack AI SaaS",
            description: "ResumeCraft AI is an intelligent resume builder that helps users create, edit, and download professional, ATS-optimized resumes with ease. Powered by AI, it provides smart suggestions, step-by-step guidance, and designed moderb ATS friendly resume Template. Perfect for students and job seekers.",
            tech: ["ReactJS", "Node.js", "Express", "MongoDB", "Clerk", "Webhooks", "Gemini AI SDK", "LangChain", "Tailwind CSS", "Material UI"],
            link: "#",
            // video: "/assets/demo videos/ResumeCraft-AI Demo.mp4",
            image: "/assets/ResumeCraft-AI -- Banner.png",
            highlights: [
                "Designed and developed a full-stack AI SaaS application using ReactJS for the frontend and Node.js with Express for the backend.",
                "Implemented user authentication and management using Clerk, ensuring secure access to the platform.",
                "Integrated Gemini AI SDK and LangChain to provide intelligent resume suggestions and content generation based on user input.",
                "Utilized MongoDB for efficient data storage and retrieval, enabling users to save and manage their resumes seamlessly.",
                "Implemented webhooks for real-time updates and notifications, enhancing user engagement and experience.",
            ],
        },
        {
            id: 2,
            title: "CodeMastery \u2014 Problem Solving Platform",
            category: "Full Stack AI SaaS",
            description: "CodeMastery is an AI-powered coding problem-solving platform that provides users with a vast collection of coding challenges, real-time feedback, and personalized learning paths. The platform leverages AI to analyze user submissions, offer hints, and suggest optimal solutions, making it an ideal tool for developers looking to enhance their coding skills.",
            tech: ["ReactJS", "Node.js", "Express", "PostgreSQL", "Custom Authentication", "Role-Based Access Control", "Gemini AI SDK", "Tailwind CSS", "Material UI"],
            link: "https://code-mastery-opal.vercel.app/",
            video: "/assets/demo videos/ResumeCraft-AI Demo.mp4",
            image: "/assets/ResumeCraft-AI -- Banner.png",
            highlights: [
                "Designed and developed a full-stack AI SaaS application using ReactJS for the frontend and Node.js with Express for the backend.",
                "Implemented a custom authentication system with role-based access control to manage user permissions and ensure secure access to the platform.",
                "Integrated Gemini AI SDK to provide real-time feedback and hints based on user submissions, enhancing the learning experience.",
                "Utilized PostgreSQL for efficient data storage and retrieval, enabling users to track their progress and manage their coding challenges effectively.",
                "Implemented responsive design principles using Tailwind CSS and Material UI to ensure a seamless user experience across devices.",
            ],
        },
        {
            id: 3,
            title: "Stocks Insights \u2014 Stock Market Analysis Platform",
            category: "Full Stack + AI Project",
            description: "Stocks Insights is a stock market analysis platform that provides real-time data on stock prices, market capitalization, and daily percentage changes for various stocks. It features a clean and responsive UI with search functionality and filter options, making it easy for users to stay updated with latest stock market trends.",
            tech: ["ReactJS", "TypeScript", "Chart.js", "Tailwind CSS", "Material UI", "Dynamic Routing", "REST APIs"],
            link: "https://stock-insights-xi.vercel.app/",
            video: "/assets/demo videos/Stocks-Insights Demo.mp4",
            image: "/assets/Stocks-Insights -- Banner.png",
            highlights: [
                "Engineered a real-time stock tracking system displaying live price data, market capitalization, and daily percentage changes for multiple stocks.",
                "Integrated interactive data visualization using Chart.js to present historical trends, improving data interpretability for users.",
                "Built a responsive and high-performance UI using Tailwind CSS and Material UI, ensuring smooth user experience across devices.",
                "Implemented search, filtering, and scalable data handling to support efficient exploration of large sets of stock data.",
                "Positioned the platform towards AI-driven financial insights, enabling future integration of predictive analytics and automated summaries."
            ],
        },
        {
            id: 4,
            title: "CryptoTracker \u2014 Cryptocurrency Portfolio Tracker",
            category: "Full Stack and Generative AI Project",
            description: "CryptoTracker is a full-stack cryptocurrency portfolio tracking application that provides real-time data on prices, market capitalization, and daily percentage changes for various cryptocurrencies. It features a clean and responsive UI with search functionality and filter options, making it easy for users to stay updated with the latest crypto market trends.",
            tech: ["ReactJS", "Dynamic Routing", "Chart.js", "Swiper (Carousel)", "Tailwind CSS", "Material UI"],
            link: "https://crypto-tracker-alpha-bay.vercel.app/",
            video: "/assets/demo videos/ResumeCraft-AI Demo.mp4",
            image: "/assets/ResumeCraft-AI -- Banner.png",
            highlights: [
                "Developed a responsive cryptocurrency tracker web application using ReactJS, providing real-time data on prices, market capitalization, and daily percentage changes for various cryptocurrencies.",
                "Implemented dynamic routing to enable seamless navigation between different cryptocurrency details and market trends.",
                "Integrated Chart.js to visualize price trends and market data, enhancing the user experience with interactive charts.",
                "Utilized Swiper (Carousel) to create an engaging and user-friendly interface for browsing through different cryptocurrencies.",
                "Applied Tailwind CSS and Material UI to design a clean and responsive UI, ensuring optimal performance across devices.",
            ],
        },
        {
            id: 5,
            title: "BrainBox — AI-Powered Knowledge & Insight Engine",
            category: "Full Stack and Generative AI Project",
            description: "CryptoTracker is a full-stack cryptocurrency portfolio tracking application that provides real-time data on prices, market capitalization, and daily percentage changes for various cryptocurrencies. It features a clean and responsive UI with search functionality and filter options, making it easy for users to stay updated with the latest crypto market trends.",
            tech: ["ReactJS", "Dynamic Routing", "Chart.js", "Swiper (Carousel)", "Tailwind CSS", "Material UI"],
            link: "https://crypto-tracker-alpha-bay.vercel.app/",
            video: "/assets/demo videos/ResumeCraft-AI Demo.mp4",
            image: "/assets/ResumeCraft-AI -- Banner.png",
            highlights: [
                "Developed a responsive cryptocurrency tracker web application using ReactJS, providing real-time data on prices, market capitalization, and daily percentage changes for various cryptocurrencies.",
                "Implemented dynamic routing to enable seamless navigation between different cryptocurrency details and market trends.",
                "Integrated Chart.js to visualize price trends and market data, enhancing the user experience with interactive charts.",
                "Utilized Swiper (Carousel) to create an engaging and user-friendly interface for browsing through different cryptocurrencies.",
                "Applied Tailwind CSS and Material UI to design a clean and responsive UI, ensuring optimal performance across devices.",
            ],
        },
        {
            id: 6,
            title: "AI Career & Education Advisor — Intelligent Guidance Platform",
            category: "Full Stack + AI Project",
            description: "AI Career & Education Advisor is an intelligent decision-support platform that helps users discover suitable career paths based on their skills, interests, and academic background. The system leverages AI to generate personalized career recommendations, learning roadmaps, and actionable insights, enabling users to make informed career decisions.",
            tech: ["ReactJS", "Node.js", "Express.js", "MongoDB", "Gemini API", "REST APIs", "Tailwind CSS", "Material UI"],
            link: "#",
            video: "/assets/demo videos/Stocks-Insights Demo.mp4",
            image: "/assets/Stocks-Insights -- Banner.png",
            highlights: [
                "Engineered an AI-powered recommendation system that analyzes user inputs (skills, interests, education) to generate personalized career paths.",
                "Integrated LLM-based APIs (Gemini) to produce structured career insights, explanations, and learning roadmaps.",
                "Designed a full-stack architecture using MERN stack to manage user data, queries, and dynamic AI responses efficiently.",
                "Implemented intelligent prompt engineering to improve relevance and accuracy of AI-generated career suggestions.",
                "Built a clean and responsive frontend using React and Tailwind CSS for an intuitive user experience.",
                "Developed RESTful APIs to handle seamless communication between frontend and backend systems.",
                "Positioned the platform as a digital AI career counselor, enabling scalable and personalized guidance for students and early professionals.",
                "Structured the system for future enhancements like skill-gap analysis, job matching, and agent-based career workflows."
            ],
        },
    ],
    education: [
        {
            degree: "Bachelor of Technology in Computer Science",
            school: "Bansal Group of Institutes (RGPV)",
            year: "2023 - 2027",
            details: "Relevent Coursework: Software Engineering, OS, OOPs, Data Structures & Algorithms.",
        },
    ],
    certifications: [
        {
            name: "Generative AI with LLMs",
            issuer: "Infosys Springboard",
            period: "April 2026 \u2014 May 2026",
        },
        {
            name: "OCI Generative AI Professional",
            issuer: "Oracle Cloud Infrastructure",
            period: "Sep 2025",
        },
    ],
};
