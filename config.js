/* Edit this file to personalize the portfolio. Keep unavailable details empty. */
window.PORTFOLIO = {
  name: "Abrianne Buenacifra",
  shortName: " ",
  title: "BSIT Student | Aspiring Web Developer | IT Professional",
  location: "Taguig, Philippines",
  introduction: "I'm a technology enthusiast learning to turn thoughtful ideas into useful, welcoming digital experiences. I enjoy exploring web development, building practical projects, and growing my skills one step at a time.",
  profileImage: "assets/profile.jpg", // Replace with your photo path.
  cvPath: "", // Add your real PDF path, for example: "assets/your-cv.pdf".
  email: "abriannebuenacifra@gmail.com", // Add your email address.
  socials: [
    { name: "GitHub", url: "https://github.com/buenacifra-abrianne", icon: "⌘" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/abrianne-buenacifra/", icon: "in" },
    { name: "Facebook", url: "https://www.facebook.com/abrianneb", icon: "f" }
  ],
  projects: [
  {
    title: "PUP Taguig Website",
    category: "Web Development",
    description: "A content management system designed to streamline university website management, allowing administrators to manage announcements, academic information, and institutional content through a centralized platform.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "AWS"],
    visual: "portfolio",
    featured: true,
    liveUrl: "https://puptweb.isaxbsit2027.com",
    sourceUrl: "https://github.com/buenacifra-abrianne/pupt-website"
  },
  {
    title: "Cafe LG POS & Inventory System",
    category: "Web Development",
    description: "A point-of-sale and inventory management system developed to simplify cafe operations, track product stocks, manage transactions, and organize sales records.",
    technologies: ["PHP", "MySQL", "JavaScript", "CSS"],
    visual: "planner",
    featured: true,
    liveUrl: "",
    sourceUrl: ""
  },
  {
    title: "SVNHS Ubiquitous Learning Website",
    category: "Web Development",
    description: "An educational website developed to support ubiquitous learning by providing students and teachers with accessible learning resources and a centralized online learning environment.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    visual: "inventory",
    featured: true,
    liveUrl: "",
    sourceUrl: ""
  }
],
  skills: [
    { category: "Front-End Development", icon: "✳", technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"] },
    { category: "Back-End & APIs", icon: "⌘", technologies: ["PHP", "Laravel", "REST APIs"] },
    { category: "Database & Cloud", icon: "◈", technologies: ["MySQL", "MariaDB", "AWS"] },
    { category: "Development Tools", icon: "⌁", technologies: ["Git", "GitHub", "VS Code", "Postman"] }
  ],
  certifications: [] // Add only credentials you have actually earned.
};
