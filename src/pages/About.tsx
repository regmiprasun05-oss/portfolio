import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./About.module.css";

const About = () => {
  const { ref: sectionRef, className: sectionAnimation } =
    useScrollAnimation<HTMLDivElement>(styles.fadeIn);
  const { ref: titleRef, className: titleAnimation } =
    useScrollAnimation<HTMLHeadingElement>(styles.slideDown);
  const { ref: paragraphRef, className: paragraphAnimation } =
    useScrollAnimation<HTMLParagraphElement>(styles.slideUp);

  return (
    <section className={`${styles.aboutSection} ${sectionAnimation}`} ref={sectionRef}>
      <h1 className={titleAnimation} ref={titleRef}>
        About Me
      </h1>
      <p className={paragraphAnimation} ref={paragraphRef}>
        I'm a passionate frontend developer who loves building clean,
        interactive, and user-friendly web experiences. I specialize in React,
        TypeScript, and modern UI frameworks, and I enjoy turning ideas into
        responsive, functional applications.
        <br /><br />
        I’m constantly learning new technologies, improving my design sense,
        and refining my code to deliver better user experiences. Whether it's
        crafting pixel-perfect layouts, designing smooth animations, or writing
        maintainable code, I always focus on quality and attention to detail.
        <br /><br />
        When I'm not coding, I enjoy exploring new tools, improving my workflow,
        and working on personal projects that help me grow as a developer.
      </p>
    </section>
  );
};

export default About;
