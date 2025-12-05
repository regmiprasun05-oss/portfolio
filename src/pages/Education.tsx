import { FaSchool, FaUniversity } from "react-icons/fa";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./Education.module.css";

const Education = () => {
  const titleAnim = useScrollAnimation<HTMLHeadingElement>(styles.slideDown);

  const educationData = [
    {
      id: 1,
      title: "Secondary Education Examination (10)",
      institution: "Brihaspati Vidhyasadan",
      year: "2018",
      icon: <FaSchool className="text-blue-400 text-4xl" />,
    },
    {
      id: 2,
      title: "School Leaving Certificate (10+2)",
      institution: "Trinity International College",
      year: "2020",
      icon: <FaSchool className="text-green-400 text-4xl" />,
    },
    {
      id: 3,
      title: "Bachelor of Information Technology Engineering (BE-IT)",
      institution: "Everest Engineering College",
      year: "2021-2025",
      icon: <FaUniversity className="text-green-400 text-4xl" />,
    },
  ];

  return (
    <section id="education" className={styles.educationSection}>
      <h1 ref={titleAnim.ref} className={titleAnim.className}>
        Education
      </h1>

      <div className={styles.educationCards}>
        {educationData.map((edu) => {
          const { ref, className } = useScrollAnimation<HTMLDivElement>(styles.fadeIn);
          return (
            <div key={edu.id} ref={ref} className={`${styles.educationCard} ${className}`}>
              {edu.icon}
              <h2>{edu.title}</h2>
              <p>{edu.institution}</p>
              <p>{edu.year}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;