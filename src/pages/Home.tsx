import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./Home.module.css";

const Home = () => {
  const { ref: sectionRef, className: sectionAnimation } =
    useScrollAnimation<HTMLDivElement>(styles.fadeIn);
  const { ref: titleRef, className: titleAnimation } =
    useScrollAnimation<HTMLHeadingElement>(styles.slideDown);
  const { ref: subtitleRef, className: subtitleAnimation } =
    useScrollAnimation<HTMLParagraphElement>(styles.slideUp);

  return (
    <section
      id="home"
      className={`pt-72 p-8 text-center min-h-screen bg-cover bg-center bg-no-repeat ${sectionAnimation}`}
      style={{ backgroundImage: "url('/Portfolio1.jpg')" }}
      ref={sectionRef}
    >
      <h1
        className={`text-8xl font-bold mb-4 text-white ${titleAnimation}`}
        ref={titleRef}
      >
        Hi, I'm Prasun Regmi
      </h1>

      <p
        className={`text-lg mt-2 text-white ${subtitleAnimation}`}
        ref={subtitleRef}
      >
        I am a Frontend Developer & Web Designer.
      </p>
    </section>
  );
};

export default Home;
