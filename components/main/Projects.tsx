import React from "react";
import ProjectCard from "../sub/ProjectCard";

const projects = [
  {
    src: "/NextWebsite.png",
    title: "Pare-feu dynamique avec iptables",
    description:
      "Configuration et déploiement d’un pare-feu Linux pour sécuriser un réseau d’entreprise avec règles de filtrage et gestion des flux entrants/sortants.",
  },
  {
    src: "/project2.png",
    title: "Application de voyage intelligente",
    description:
      "Plateforme Flutter + Django pour planifier des itinéraires, découvrir des points d’intérêt et organiser des déplacements avec une interface fluide.",
  },
  {
    src: "/CardImage.png",
    title: "Agent email intelligent",
    description:
      "Agent IA autonome capable de résumer, rédiger et envoyer des emails via n8n, Claude et l’API Gmail.",
  },
  {
    src: "/SpaceWebsite.png",
    title: "Site vitrine CEIMPORT",
    description:
      "Site responsive développé pour une entreprise d’import-export avec une présence digitale claire et professionnelle.",
  },
];

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        Projets phares
      </h1>
      <div className="h-full w-full flex flex-col md:grid md:grid-cols-2 xl:grid-cols-4 gap-10 px-10">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.src}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
