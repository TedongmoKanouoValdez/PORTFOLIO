import { RevealOnScroll } from "../RevealOnScroll";
export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center ">
            Mes Projets
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
              <h3 className="text-xl font-bold mb-2">
                {" "}
                Développeur WordPress Full-Stack – Stage
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  avec création de templates PHP modulaires.
                </li>
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  (templates PHP modulaires, plugins personnalisés)
                </li>
                <li>
                  Optimisation des performances et du SEO (audits Lighthouse)
                </li>
                <li>Mise en place d’un système multilingue dynamique</li>
                <li>
                  Collaboration en équipe en méthode agile (suivi des tâches,
                  itérations rapides)
                </li>
              </ul>

              <div className="mt-4">
                {["WORDPRESS", "HTML", "CSS", "JAVASCRIPT", "SEO"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://innovguide.com/"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Projects -{" "}
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
              <h3 className="text-xl font-bold mb-2">
                {" "}
                Plateforme de location de bateaux entre particuliers – PANDAWAN
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>
                  Développement du backend et conception de la base de données
                </li>
                <li>
                  Creation des API et mise en place de l’authentification et du
                  CRUD complet (gestion des réservations, des paiements, des
                  bateaux et des paternaires )
                </li>
                <li>
                  Développement du frontend avec Next.js : pages dynamiques et
                  intégration des API
                </li>
                <li>Optimisation du SEO et des performances côté client</li>
                <li>Mise en place de tests automatisés et d'intégration continue CI/CD</li>
                 <li>Déploiement de l’application sur un environnement cloud</li>
                <li>
                  Rédaction du cahier des charges, élaboration d’un diagramme de
                  Gantt et suivi du Projet et devis client.
                </li>
              </ul>

              <div className="mt-4">
                {["React", "Node.js", "MongoDB"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Projects -{" "}
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
              <h3 className="text-xl font-bold mb-2">
                {" "}
                Développeur WordPress Full-Stack – Stage
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  avec création de templates PHP modulaires.
                </li>
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  (templates PHP modulaires, plugins personnalisés)
                </li>
                <li>
                  Optimisation des performances et du SEO (audits Lighthouse)
                </li>
                <li>Mise en place d’un système multilingue dynamique</li>
                <li>
                  Collaboration en équipe en méthode agile (suivi des tâches,
                  itérations rapides)
                </li>
              </ul>

              <div className="mt-4">
                {["React", "Node.js", "MongoDB"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Projects -{" "}
                </a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
              <h3 className="text-xl font-bold mb-2">
                {" "}
                Développeur WordPress Full-Stack – Stage
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  avec création de templates PHP modulaires.
                </li>
                <li>
                  Développement et personnalisation avancée de sites WordPress
                  (templates PHP modulaires, plugins personnalisés)
                </li>
                <li>
                  Optimisation des performances et du SEO (audits Lighthouse)
                </li>
                <li>Mise en place d’un système multilingue dynamique</li>
                <li>
                  Collaboration en équipe en méthode agile (suivi des tâches,
                  itérations rapides)
                </li>
              </ul>

              <div className="mt-4">
                {["React", "Node.js", "MongoDB"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-sm hover:bg-blue-500/20
                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Projects -{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
