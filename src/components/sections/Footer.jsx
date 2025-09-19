import React from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
} from 'react-icons/fa';

export const Footer = () => (
  <footer className="text-gray-300">
    <div className="h-px bg-white" />
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

      {/* Navigation */}
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        <FooterLink href="#home" icon={<FaHome />} label="Home" />
        <FooterLink href="#about" icon={<FaUser />} label="About" />
        <FooterLink href="#projects" icon={<FaProjectDiagram />} label="Projects" />
        <FooterLink href="#contact" icon={<FaEnvelope />} label="Contact" />
      </nav>

      {/* Liens sociaux */}
      <div className="flex justify-center gap-6 text-2xl">
        <SocialIcon href="#github" icon={<FaGithub />} />
        <SocialIcon href="#linkedin" icon={<FaLinkedin />} />
        <SocialIcon href="#linkedin" icon={<FaEnvelope />} />
        
      </div>

      {/* Citation */}
      <blockquote className="text-center italic text-gray-400 max-w-1xl mx-auto">
        « Il n’y a pas de barrières à ce que tu peux accomplir, si ton esprit est libre d’imaginer. »
      </blockquote>

      {/* Copyright */}
      <p className="text-center text-sm text-gray-500">
        © 2023 Valdez TED. Tout droits réservés.
      </p>
    </div>
  </footer>
);

/* Sous-composants */
const FooterLink = ({ href, icon, label }) => (
  <a
    href={href}
    className="flex items-center gap-2 hover:text-blue-400 transition-colors duration-200"
  >
    {icon}
    <span>{label}</span>
  </a>
);

const SocialIcon = ({ href, icon }) => (
  <a
    href={href}
    aria-label={href.replace('#', '')}
    className="hover:text-blue-400 transition-colors duration-200"
  >
    {icon}
  </a>
);

export default Footer;