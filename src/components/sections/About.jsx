import { RevealOnScroll } from "../RevealOnScroll";

import {
  FaAngular,
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaJava,
  FaPhp,
  FaMicrosoft,
  FaDatabase,
  FaDocker,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiBootstrap,
  SiSpringboot,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiPrisma,
  SiJenkins,
  SiFreelancer,
  SiSymfony,
  // SiMicrosoftsqlserver,
} from "react-icons/si";

export const About = () => {
  /* 1. FRONTEND */
  const frontendSkills = [
    { name: "Angular", icon: <FaAngular /> },
    { name: "React", icon: <FaReact /> },
    { name: "Next.js", icon: <SiTypescript /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "TailwindCSS", icon: <SiTailwindcss /> },
    { name: "Bootstrap", icon: <SiBootstrap /> },
  ];

  /* 2. BACKEND */
  const backendSkills = [
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express", icon: <FaNodeJs /> },
    { name: "Java", icon: <FaJava /> },
    { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "PHP", icon: <FaPhp /> },
    { name: "Symfony", icon: <SiSymfony /> },
    { name: "C#", icon: <FaMicrosoft /> },
    { name: "ASP.NET", icon: <FaMicrosoft /> },
  ];

  /* 3. BASES DE DONNÉES */
  const dbSkills = [
    { name: "MySQL", icon: <SiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    // { name: "SQL Server", icon: <DiMsqlServer /> },
  ];

  /* 4. OUTILS / DEVOPS / MÉTHODES */
  const toolsSkills = [
    { name: "Prisma", icon: <SiPrisma /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Git", icon: <FaGitAlt /> },
    { name: "CI/CD", icon: <SiJenkins /> },
    { name: "Agile", icon: <FaDatabase /> },
    { name: "Architecture MVC", icon: <FaDatabase /> },
    { name: "REST", icon: <FaDatabase /> },
    { name: "API", icon: <FaDatabase /> },
    { name: "Trello", icon: <FaDatabase /> },
    { name: "ProjectLibre", icon: <SiFreelancer /> },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            À propos de moi
          </h2>

          <div className="rounded-xl p-8 border border-white/10 hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              "Passionné par l'écosystème complet du développement moderne, je
              construis des applications robustes en combinant des interfaces
              intuitives avec des architectures back-end scalables, tout en
              assurant la qualité du code, la performance des bases de données
              et l'automatisation des processus CI/CD pour livrer des solutions
              enterprise-ready."
            </p>

            {/* 4 BLOCS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SkillBlock title="Frontend" skills={frontendSkills} />
              <SkillBlock title="Backend" skills={backendSkills} />
              <SkillBlock title="Base de données" skills={dbSkills} />
              <SkillBlock title="Outils & Méthodes" skills={toolsSkills} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Formations</h3>

              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>
                  <strong>
                    Master en Chef de Projet Web Digitaux - Développement web et
                    mobile
                  </strong>{" "}
                  - Digital School of Paris (2024-2025)
                </li>
                <li>
                  <strong>Bachelor en Développement web et mobile</strong> -
                  Digital School of Paris (2023-2024)
                </li>
                <li>
                  <strong>
                    DEC (diplôme d'étude collégiale) en développement web et
                    mobile
                  </strong>{" "}
                  - Collège communautaire du Nouveau-Brunswick (CCCN)
                  (2021-2023)
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Work Experience</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">
                    Software Engineer at ABC corp (2023-Present)
                  </h4>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold">Intern at startups (2023)</h4>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit Rest
                    API.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

/* Sous-bloc réutilisable */
const SkillBlock = ({ title, skills }) => (
  <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((tech, key) => (
        <span
          key={key}
          className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm
                     hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
        >
          {tech.icon}
          {tech.name}
        </span>
      ))}
    </div>
  </div>
);
