/**
 * Modular portfolio data.
 * Append new objects to `projects` or `experiences` to update the site
 * without modifying HTML or rendering logic.
 */
const PORTFOLIO = {
  about: {
    bio: "Hi, I'm Rafael Carro. I study Computer Engineering at UNICAMP (Universidade Estadual de Campinas), Brazil. My current interests are competitive programming, cybersecurity, and embedded systems. I have experience with C/C++, JavaScript/TypeScript, and Python.",
    conwayGif: "media/Conway_Example.gif",
    conwayAlt: "Conway's Game of Life cellular automaton"
  },

  /**
   * Project Entry schema:
   * - title (string, required)
   * - summary (string, required)
   * - url (string, required)
   * - badge (string, optional)
   * - repoUrl (string, optional)
   */
  projects: [
    {
      title: "Antares Foguetemodelismo",
      badge: "2023 Latin America Space Challenge 1km Category Winner",
      summary: "Rocketry team from UNICAMP that researches and develops rockets for competitions, where I actively work on the Eletronics Department",
      url: "https://www.antaresunicamp.com.br/",
      repoUrl: "https://github.com/AntaresOrg"
    },
    {
      title: "Solar System Simulation",
      badge: "Campinas NASA Space Apps Challenge 2025 Winner",
      summary: "An interactive 3D solar system simulation built with Three.js that won the 2025 Campinas NASA Space Apps Challenge.",
      url: "https://rafaelcarro.github.io/ThreeSolarSystemModel/",
      repoUrl: "https://github.com/RafaelCarro/ThreeSolarSystemModel"
    }
  ],

  /**
   * Experience Entry schema:
   * - title (string, required)
   * - image (string, required)
   * - imageAlt (string, required)
   * - description (string, required)
   * - role (string, optional)
   * - period (string, optional)
   * - url (string, optional)
   */
  experiences: [
    {
      title: "TENCHI SECURITY",
      image: "media/Tenchi.png",
      imageAlt: "Tenchi Security logo",
      description: "Tenchi is a cybersecurity startup focused on third-party security assessments. I worked on the back-end API team using Node.js and TypeScript to integrate the Zanshin engine with the portal front-end, leveraging AWS and GitHub to build it in a serverless and secure way."
    },
    {
      title: "MARATONIC",
      image: "media/MaratonIC.png",
      imageAlt: "MaratonIC logo",
      description: "I was a scholarship holder for MaratonIC throughout 2023 for studies in competitive programming. I competed for UNICAMP in SBC national marathons, internal contests, and Samsung-UNICAMP marathons, training on Codeforces and LeetCode."
    }
  ],

  contact: {
    professional: [
      { label: "LINKEDIN", href: "https://www.linkedin.com/in/rafaelcarrog/" },
      { label: "GITHUB", href: "https://github.com/RafaelCarro" }
    ],
    personal: [
      { label: "EMAIL", href: "mailto:rafaelcgaudim@yahoo.com.br" },
      { label: "TELEGRAM", href: "https://t.me/RafaCarro" },
      { label: "CODEFORCES", href: "https://codeforces.com/profile/RafaCarro" }
    ]
  }
};
