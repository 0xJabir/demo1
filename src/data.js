export const userData = {
    name: "Alex Smith",
    role: "Full Stack Developer",
    tagline: "Building digital experiences that matter.",
    bio: "I'm a passionate Full Stack Developer with experience in building modern web applications. I specialize in React, Node.js, and cloud technologies. I love solving complex problems and creating intuitive user interfaces.",
    email: "alex@example.com",
    location: "San Francisco, CA",
    socialLinks: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
    },
    stats: {
        yearsOfExperience: 5,
        projectsCompleted: 24,
    },
};

export const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive dashboard for managing online stores, featuring real-time analytics and inventory management.",
        image: "https://placehold.co/600x400/1e293b/64ffda?text=Project+1",
        tech: ["React", "Tailwind", "Node.js"],
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        title: "Task Management App",
        description: "A collaborative task manager with Kanban boards, real-time updates, and team features.",
        image: "https://placehold.co/600x400/1e293b/64ffda?text=Project+2",
        tech: ["Next.js", "Firebase", "TypeScript"],
        liveUrl: "#",
        githubUrl: "#",
    },
    {
        title: "Portfolio Template",
        description: "A modern, responsive portfolio template for developers with dark mode and animations.",
        image: "https://placehold.co/600x400/1e293b/64ffda?text=Project+3",
        tech: ["React", "Framer Motion", "Tailwind"],
        liveUrl: "#",
        githubUrl: "#",
    },
];

export const skills = [
    {
        category: "Frontend",
        items: [
            { name: "React", icon: "FaReact", color: "#61DAFB" },
            { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
            { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38B2AC" },
            { name: "HTML5", icon: "FaHtml5", color: "#E34F26" },
            { name: "CSS3", icon: "FaCss3Alt", color: "#1572B6" },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
            { name: "Express", icon: "SiExpress", color: "#000000" },
            { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
            { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
        ],
    },
    {
        category: "Tools",
        items: [
            { name: "Git", icon: "FaGitAlt", color: "#F05032" },
            { name: "Docker", icon: "FaDocker", color: "#2496ED" },
            { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
            { name: "Figma", icon: "FaFigma", color: "#F24E1E" },
        ],
    },
];
