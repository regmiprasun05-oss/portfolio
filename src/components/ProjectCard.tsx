import type { Project } from "../types";
import styles from "../pages/Projects.module.css"; // IMPORT CSS MODULE

interface Props {
  project: Project;
}

const ProjectCard = ({ project }: Props) => {
  return (
    <div className={styles.projectCardContent}>
      
      {/* Image */}
      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          className={styles.projectImage}   // ✅ FIXED
        />
      )}

      {/* Title */}
      <h2 className="font-bold text-xl mb-2">{project.title}</h2>

      {/* Description */}
      <p className={`${styles.projectDescription} mb-4`}>
        {project.description}
      </p>

      {/* Links */}
      <div className="space-x-3">
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            GitHub
          </a>
        )}

        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            className="text-green-400 hover:underline"
          >
            Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
