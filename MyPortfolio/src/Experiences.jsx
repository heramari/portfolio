import "./css/sections.css";
import "./css/experiences.css";

const experiences = [
  {
    organization: "Protect the Seatizens: A Marine Conservation Advocacy Group",
    location: "Biñan, Laguna",
    role: "Research Head",
    year: "2023",
    points: [
      "Led a 4-person research team to gather data for Philippine marine conservation",
      "Collaborated closely with Earth Island Institute Philippines to support advocacy",
    ],
  },
  {
    organization: "Microchip Technology Operations (Philippines) Corporation",
    location: "Canlubang, Laguna",
    role: "Intern",
    year: "2026",
    points: [
      "Assisted in the frontend development of a web application using C# and Blazor",
      "Collaborated with the Information Services team in developing and implementing application features",
    ],
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="section page-section">
      <h2 className="section__title">Experiences</h2>
      
      <ul className="experience__list">
        {experiences.map((item) => (
          <li key={item.organization} className="experience-item">
            <div className="experience-item__row">
              <h4 className="experience-item__organization">{item.organization}</h4>
              <span className="experience-item__meta">{item.location}</span>
            </div>

            <div className="experience-item__row">
              <p className="experience-item__role">{item.role}</p>
              <time className="experience-item__meta" dateTime={item.year}>
                {item.year}
              </time>
            </div>

            <ul className="experience-item__points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
