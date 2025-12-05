import { useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import styles from "./Contact.module.css";

const Contact = () => {
  const { ref: sectionRef, className: sectionAnimation } =
    useScrollAnimation<HTMLDivElement>(styles.slideUp);
  const { ref: buttonRef, className: buttonAnimation } =
    useScrollAnimation<HTMLButtonElement>(styles.fadeIn);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.submit();
    setName("");
    setEmail("");
    setMessage("");
    alert("Message sent!");
  };

  return (
    <section className={`${styles.contactSection} ${sectionAnimation}`} ref={sectionRef}>
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Contact</h1>

      <div className={styles.contactBoxes}>
        {/* Contact info box */}
        <div className={styles.contactInfoBox}>
          <p className="mb-6 text-lg md:text-xl font-semibold">
            Currently open for new opportunities or people to share ideas with! 
            For any other information about me or my work, feel free to reach out!
          </p>
          <p className="text-lg md:text-xl font-bold mb-1">Email: regmiprasun05@gmail.com</p>
          <p className="text-lg md:text-xl font-bold mb-2">Phone: +977-9865071456</p>
          <a
            href="/CV (7).pdf"
            download
            className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Download Resume
          </a>
        </div>

        {/* Contact form box */}
        <div className={styles.contactFormBox}>
          <form
            action="https://formspree.io/f/xzzozdbd"
            method="POST"
            onSubmit={handleSubmit}
            className={`${styles.contactForm} flex flex-col gap-4`}
          >
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
            />
            <textarea
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              rows={5}
              required
            />
            <button type="submit" className={buttonAnimation} ref={buttonRef}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
