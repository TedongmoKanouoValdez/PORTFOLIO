import { RevealOnScroll } from "../RevealOnScroll";
import { FaDownload } from "react-icons/fa";
import cvFile from "../../assets/cv.pdf";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400  bg-clip-text text-transparent leading-right">
            Hello, Je suis Valdez TEDONGMO
          </h1>
          <p className="text-gray-400 text-lg md-8 max-w-lg mx-auto">
            Étudiante en Master 1 en informatique à Paris, je suis en quête
            d’une alternance en développement full-stack afin d’acquérir une
            expérience significative et de mettre mes compétences au service de
            projets concrets et innovants.
          </p>

          <div className="flex justify-center space-x-4 mt-4">
            <a
              href={cvFile}
              download="CV_Valdez_2025.pdf"
              className="inline-flex items-center gap-2 bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5
                 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              <FaDownload className="w-4 h-4 flex-shrink-0" />
              Telecharger mon CV
            </a>

            <a
              href="#contact"
              className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5
                 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
            >
              Contactez-moi
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
