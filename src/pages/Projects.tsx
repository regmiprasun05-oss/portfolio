import type { Project } from "../types";
import ProjectCard from "../components/ProjectCard";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./Projects.module.css";

const projects: Project[] = [
  {
    id: 1,
    title: "Memory-App",
    description:
      "A React memory game that fetches images from an API, shuffles cards on each click, and tracks both current and best scores. Fully interactive and styled.",
    githubLink: "https://github.com/regmiprasun05-oss/memory-game",
    image: "/images/memory-app1.jpg",
  },
  {
    id: 2,
    title: "Shopping-Cart",
    description:
      "A React e-commerce app with a homepage, shop page, and cart page, featuring dynamic product quantities and real-time cart updates. Products are fetched from an API, fully interactive, styled, and tested for smooth user experience.",
    githubLink: "https://github.com/regmiprasun05-oss/shopping-cart",
    image: "/images/shopping-cart1.jpg",
  },
  {
    id: 3,
    title: "Ecoconnect",
    description:
      "A PHP-based web application focused on environmental awareness, events, and community engagement. It’s for various environmental organization to provide an eco-community platform.",
    githubLink: "https://github.com/regmiprasun05-oss/Ecoconnect",
    image: "/images/ecoconnect1.jpg",
  },
  {
    id: 4,
    title: "MazeRunner",
    description:
      "This is a maze-solving or maze-generation project in Java using BFS and DFS logics for algorithm and data structure learning.",
    githubLink: "https://github.com/regmiprasun05-oss/mazerunner",
    image: "/images/mazerunner1.jpg",
  },
];

const ProjectsSection = () => {
  const titleAnim = useScrollAnimation<HTMLHeadingElement>(styles.animateSlideDown);

  return (
    <section className={styles.projectsSection}>
      <h1 ref={titleAnim.ref} className={`${styles.title} ${titleAnim.className}`}>
        Projects
      </h1>

      <div className={styles.projectsGrid}>
        {projects.map((proj: Project, index) => {
          const { ref, className } =
            useScrollAnimation<HTMLDivElement>(styles.animateFadeIn);

          return (
            <div
              key={proj.id}
              ref={ref}
              className={`${styles.projectCardWrapper} ${className}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <ProjectCard project={proj} />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
