// ============================================================
//  EDIT YOUR WEBSITE CONTENT HERE
//  Change the text, save, then run `npm run build`.
// ============================================================

export const site = {
  brand: "RAMZSTORE",
  alias: "RamzCriz",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ramzstore12.my.id",
  title: "RAMZSTORE — Discord Bot & Web Developer",
  description:
    "RAMZSTORE is the independent development studio of RamzCriz: Discord bot development, front-end, back-end and full-stack web development, API integration and automation. Remote, worldwide.",
  location: "Sukabumi, Indonesia",
  email: "reyeuy75@gmail.com",
  discord: "ramzcriz12", // your exact Discord username
  // Digits only, with country code and no "+" or spaces (Indonesia starts with 62).
  // Leave "" until you want to publish a number.
  whatsapp: "6287881889850",
  github: "", // e.g. "https://github.com/your-name" (hidden while empty)
  // Default: API route sendiri (kirim email lewat Resend). Bisa diganti URL Formspree.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/contact",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export const principles = [
  { title: "Practical projects", text: "I build personal and practical development projects that solve a concrete need." },
  { title: "Automation and integration", text: "I am interested in automating routine work and connecting systems so they work together." },
  { title: "Hands-on improvement", text: "I keep improving by building, testing, and fixing real code." },
  { title: "Function first", text: "I focus on functionality, usability, and problem-solving." },
];

export const services = [
  {
    command: "/discord-bot",
    title: "Discord Bot Development",
    summary: "Bots that run commands, record data, and take repetitive work off your server team.",
    items: ["Custom Discord bots", "Command systems", "Automation", "Transaction logging", "API and webhook integration", "Server utility systems"],
  },
  {
    command: "/front-end",
    title: "Front-end Web Development",
    summary: "Interfaces that are clear to use and adapt to any screen.",
    items: ["Responsive website development", "Landing pages", "Modern user interfaces", "Website optimization"],
  },
  {
    command: "/back-end",
    title: "Back-end Web Development",
    summary: "The server side of your product: data, accounts, and connections to other services.",
    items: ["Server-side functionality", "Database integration", "Authentication systems", "API development and integration"],
  },
];

export type Project = {
  name: string;
  category: string;
  description: string;
  highlights: string[];
  /** Add only what you really used, e.g. ["Node.js", "MySQL"]. */
  technologies: string[];
  /** Leave "" if unknown. */
  status: "" | "Live" | "Completed" | "In development";
  /** Put a screenshot in /public/projects/ and write "/projects/name.png". */
  image: string;
  /** Live demo or repository. Hidden while empty. */
  link: string;
  visual: "platform" | "ledger" | "notify";
};

export const projects: Project[] = [
  {
    name: "Pandu Hub",
    category: "Web platform + Discord bot",
    description: "A web-based platform integrated with Discord bot functionality, featuring a login system and multilingual support across six languages.",
    highlights: ["Discord bot integration", "Login system", "Six languages", "User accounts", "Order status", "Free and VIP plans", "Tutorials and FAQ"],
    technologies: ["Node.js", "Discord.js", "PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    status: "Live",
    image: "/projects/pandu-hub.jpg",
    link: "https://www.panduhub.my.id/",
    visual: "platform",
  },
  {
    name: "Warung Bot",
    category: "Discord bot",
    description: "A Discord bot project designed to record and organize transaction data. Staff build an order from dropdown menus, then the bot calculates the total and saves it.",
    highlights: ["Slash command ordering", "Dropdown menus", "Automatic totals", "Transaction records"],
    technologies: ["Node.js", "Discord.js", "JSON"],
    status: "",
    image: "/projects/warung-bot.jpg",
    link: "",
    visual: "ledger",
  },
  {
    name: "QRIS Cashier & NotifGate",
    category: "Transaction support + Android",
    description: "A transaction-support project combining a QRIS cashier system with an Android notification-reader application. In the checkout flow, the buyer pays by QRIS and uploads proof, then receives an access key by Discord message and a VIP role automatically.",
    highlights: ["QRIS cashier", "Android notification reader", "Automatic key delivery", "Discord role assignment"],
    technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Node.js"],
    status: "",
    image: "/projects/qris-cashier.jpg",
    link: "",
    visual: "notify",
  },
];

export const stack = [
  { group: "Languages and markup", items: ["JavaScript", "PHP", "HTML5", "CSS3"] },
  { group: "Runtime and bots", items: ["Node.js", "Discord.js"] },
  { group: "Data and APIs", items: ["MySQL", "JSON", "REST API"] },
  { group: "Version control", items: ["Git", "GitHub"] },
];
