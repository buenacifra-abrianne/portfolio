/* Edit this file to personalize the portfolio. Keep unavailable details empty. */
window.PORTFOLIO = {
  name: "Abrianne Buenacifra",
  shortName: " ",
  title: "BSIT Student | Aspiring Web Developer | IT Professional",
  location: "Taguig, Philippines",
  introduction: "I'm a technology enthusiast learning to turn thoughtful ideas into useful, welcoming digital experiences. I enjoy exploring web development, building practical projects, and growing my skills one step at a time.",
  profileImage: "assets/profile.jpg", // Replace with your photo path.
  cvPath: "assets/Buenacifra Resume.pdf", // Add your real PDF path, for example: "assets/your-cv.pdf".
  email: "abriannebuenacifra@gmail.com", // Add your email address.
  socials: [
    { name: "GitHub", url: "https://github.com/buenacifra-abrianne", icon: "assets/icons/github.svg" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/abrianne-buenacifra/", icon: "assets/icons/linkedin.svg" },
    { name: "Gmail", url: "mailto:abriannebuenacifra@gmail.com", icon: "assets/icons/gmail.svg" }
  ],
  projects: [
  {
    title: "PUP Taguig Website",
    category: "Web Development",
    description: "A content management system designed to streamline university website management, allowing administrators to manage announcements, academic information, and institutional content through a centralized platform.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "AWS", "HTML5 / CSS3"],
    visual: "portfolio",
    screenshot: "assets/system-shots/pupt.png", // Add the PUP Taguig screenshot path here.
    featured: true,
    liveUrl: "https://puptweb.isaxbsit2027.com",
    sourceUrl: "https://github.com/buenacifra-abrianne/pupt-website"
  },
  {
    title: "Cafe LG POS & Inventory System",
    category: "Web Application",
    description: "A point-of-sale and inventory management system developed to simplify cafe operations, track product stocks, manage transactions, and organize sales records.",
    technologies: ["PHP", "Supabase", "JavaScript", "HTML5 / CSS3", "Vercel"],
    visual: "planner",
    screenshot: "assets/system-shots/cafelg.png", // Keep blank until the Cafï¿½ LG screenshot is available.
    featured: true,
    liveUrl: "",
    sourceUrl: "https://github.com/buenacifra-abrianne/portfolio"
  }
],
  skills: [
    { category: "Front-End Development", icon: "?", technologies: ["JavaScript", "HTML5 / CSS3", "Vite"] },
    { category: "Back-End & APIs", icon: "?", technologies: ["Python", "RESTful APIs", "Java", "PHP"] },
    { category: "Database & Cloud", icon: "?", technologies: ["MySQL", "AWS", "Vercel", "Supabase"] },
    { category: "Development Tools", icon: "?", technologies: ["Git & Github", "VS Code", "Postman", "Notion", "Eclipse IDE", "XAMPP", "Antigravity IDE"] }
  ],
  technologyIcons: {
    "JavaScript": "assets/icons/javascript.svg",
    "Vite": "assets/icons/vite.svg",
    "HTML5 / CSS3": ["assets/icons/html.svg", "assets/icons/css.svg"],
    "Tailwind CSS": "assets/icons/tailwind.svg",
    "DaisyUI": "assets/icons/daisyui.svg",
    "Bootstrap": "assets/icons/bootstrap.svg",
    "Python": "assets/icons/python.svg",
    "RESTful APIs": "assets/icons/restful-api.svg",
    "Java": "assets/icons/java.svg",
    "CSS": "assets/icons/css.svg",
    "Laravel": "assets/icons/laravel.svg",
    "PHP": "assets/icons/php.svg",
    "MySQL": "assets/icons/mysql.svg",
    "SQLite": "assets/icons/sqlite.svg",
    "AWS": "assets/icons/aws.svg",
    "Vercel": "assets/icons/vercel.svg",
    "MariaDB": "assets/icons/mariadb.svg",
    "Supabase": "assets/icons/supabase.svg",
    "Git & Github": ["assets/icons/git.svg", "assets/icons/github.svg"],
    "VS Code": "assets/icons/vscode.svg",
    "Postman": "assets/icons/postman.svg",
    "Notion": "assets/icons/notion.svg",
    "Eclipse IDE": "assets/icons/eclipse.svg",
    "XAMPP": "assets/icons/xampp.svg",
    "Antigravity IDE": "assets/icons/antigravity.svg"
  },
  certifications: [
    { name: "Cybersecurity", issuer: "Asian Development Bank Institute", date: "December 2026", image: "assets/certificates/Cybersecurity.png" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "December 2026", image: "assets/certificates/Intro to Cybersec.png" },
    { name: "Core Generative AI Skills", issuer: "Cisco Networking Academy", date: "December 2026", image: "assets/certificates/Core Generative AI Skills.png" },
    { name: "404: Trust Not Found: Cybersecurity Awareness on Phishing and Social Engineering", issuer: "PUP Taguig", date: "May 2026", image: "assets/certificates/404 Trust Not Found.png" },
    { name: "OverKnights Premiere: Igniting New Beginning", issuer: "PUP Taguig", date: "September 2025", image: "assets/certificates/OverKnights Premiere.png" },
    { name: "National Certificate II in Computer Systems Servicing", issuer: "Technical Education and Skills Development Authority (TESDA)", date: "June 2023", image: "assets/certificates/NC II.png" },
    { name: "Certificate of Training", issuer: "Department of Education and Asian Christian Theological School & Colleges Inc.", date: "June 2023", image: "assets/certificates/Certificate of Training.png" }
  ]
};
