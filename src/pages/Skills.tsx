import SkillsCarousel from "../components/SkillsCarousel";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGithub, FaJava } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiC, SiCplusplus, SiPhp } from "react-icons/si";
import styles from "./skills.module.css";

const skills = [
  { name: "C", icon: <SiC className="text-gray-700 text-4xl" /> },
  { name: "C++", icon: <SiCplusplus className="text-blue-700 text-4xl" /> },
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 text-4xl" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600 text-4xl" /> },
  { name: "React", icon: <FaReact className="text-blue-400 text-4xl" /> },
  { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-400 text-4xl" /> },
  { name: "PHP", icon: <SiPhp className="text-indigo-600 text-4xl" /> },
  { name: "Java", icon: <FaJava className="text-red-600 text-4xl" /> },
  { name: "Git & GitHub", icon: <FaGithub className="text-white text-4xl" /> },
];

const SkillsSection = () => {
  return (
    <section className={`skills-section flex flex-col items-center text-center bg-gray-200 pt-8 pb-12 ${styles["animate-slideUp"]}`}>
      
      <h1 className="text-4xl font-bold mt-0 mb-6">
        Skills
      </h1>

      
      <SkillsCarousel skills={skills} />
    </section>
  );
};

export default SkillsSection;
