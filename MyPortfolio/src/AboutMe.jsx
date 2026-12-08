import "./css/sections.css";

const summary =
  "I'm a BS Computer Science student at the University of the Philippines Los Baños who enjoys turning everyday problems into working software. I've built mobile apps with Flutter, web apps with React, games in Java, and a language interpreter in Python, both on my own and with teammates. I'm looking for opportunities where I can keep learning and build things people actually use.";

export default function AboutMe() {
  return (
    <section id="about" className="section page-section">
      <h2 className="section__title">About Me</h2>

      <div className="section__callout">
        <h3 className="section__label">Summary</h3>
        <p className="section__text">{summary}</p>
      </div>

    </section>
  );
}
