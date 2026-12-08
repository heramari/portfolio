import { useState } from "react";
import "./css/sections.css";
import "./css/projects.css";
import PreviewModal from "./PreviewModal.jsx";

const REPO = "https://github.com/heramari/Projects";

const projects = [
  {
    title: "WeTravel",
    description:
      "A travel app that organizes planning activities like itineraries and agendas. Users can input travel plan names, dates, and locations using an integrated map. It features modules for flight details, accommodations, checklists, and interest-based matchmaking. A profile page allows users to set their accounts to private, restricting others to seeing only their username and plan counts.",
    tech: ["Flutter", "Firestore", "Firebase Auth"],
    folder: "WeTravel",
    images: ["/wetravel/auth.png", "/wetravel/signup.png", "/wetravel/dashboard.png", "/wetravel/add-entry.png", "/wetravel/more-deets.png", "/wetravel/profile.png"],
  },
  {
    title: "Tagabook-It",
    description:
      "A web application that facilitates direct transactions between sellers and customers. It features distinct interfaces for two user types: regular users and admins. The administrative dashboard manages product catalogs, tracks crop and poultry inventory, and generates weekly or annual sales reports. Customers can browse sorted inventories, manage dynamic shopping carts, and place Cash-on-Delivery orders.",
    tech: ["React.js", "Tailwind CSS"],
    folder: "Tagabook-It",
    images: [],
  },
  {
    title: "MILLI",
    description:
      "Milli transforms the traditional, often confusing physical prescription into a streamlined digital experience. By combining automated transcription with a prioritized, high-glanceability tracking system, Milli ensures users never miss a dose. Beyond tracking, the app integrates a community forum where users can connect and share insights within a safe, moderated healthcare space.",
    tech: ["Prototype"],
    folder: "MILLI",
    images: [],
  },
  // {
  //   title: "Expense Tracking App",
  //   description:
  //     "A practical tool designed to help users take control of their finances. It allows users to input expense names, descriptions, categories, and total amounts. It features an authentication screen for signing in or signing up, along with data persistence for user inputs.",
  //   tech: ["Flutter"],
  //   folder: "Expense_Tracking_App",
  //   images: [],
  // },
  {
    title: "Mood Tracking App",
    description:
      "A mobile application that helps users track their emotional well-being over time. Users can input their identity, exercise activity, current emotion, emotional intensity, and the day's weather.",
    tech: ["Flutter"],
    folder: "Mood_tracking_App",
    images: ["/mood-tracker/home.png", "/mood-tracker/entry.png", "/mood-tracker/sidebar.png"],
  },
  {
    title: "LOLCode Interpreter",
    description:
      "A custom-built interpreter for the LOLCode programming language. This project explores the fundamentals of lexical and syntactical analysis by turning meme-based syntax into executable logic. It supports standard LOLCode commands, variable declarations, and basic arithmetic operations.",
    tech: ["Python", "Python Shiny"],
    folder: "LOLCode_Interpreter",
    images: ["/lolcode/gui.png"],
  },
  {
    title: "Silly Pedestrian",
    description:
      "A simple local 1v1 2D game played on a single computer where two players must avoid incoming pedestrians. Each player has three lives; if a player loses all their lives, the opponent wins. If both players survive the two-minute time limit, they both win.",
    tech: ["Java", "JavaFX"],
    folder: "Silly_Pedestrian",
    images: ["/silly-peds/menu.png", "/silly-peds/instructions.png", "/silly-peds/game-proper.png", "/silly-peds/gameover.png", "/silly-peds/tie.png"],
  },
  {
    title: "Tekknoblade",
    description:
      "A local 1v1 2D sword-fighting duel played on a single computer. It features simultaneous player movement on the horizontal axis and interaction through player-controlled attacks. It also utilizes collision detection to allow players to deal damage to one another.",
    tech: ["Java", "JavaFX"],
    folder: "Tekknoblade",
    images: ["/tekknoblade/home.png", "/tekknoblade/hero-select.png", "/tekknoblade/hero-select2.png"],
  },
];

export default function Projects() {
  const [previewing, setPreviewing] = useState(null);

  return (
    <section id="projects" className="section page-section">
      <h2 className="section__title">Projects</h2>

      <ul className="projects__list">
        {projects.map((project) => {
          const hasImages = project.images.length > 0;

          return (
            <li key={project.title} className="project-item">
              <h3 className="project-item__title">{project.title}</h3>

              <ul className="project-item__chips" aria-label="Technologies used">
                {project.tech.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <p className="project-item__description">{project.description}</p>

              <div className="project-item__actions">
                <button
                  type="button"
                  className="project-item__preview"
                  disabled={!hasImages}
                  onClick={() => setPreviewing(project)}
                  aria-label={
                    hasImages
                      ? `Preview ${project.title} images`
                      : `${project.title} preview coming soon`
                  }
                >
                  {hasImages ? "Preview" : "Preview coming soon"}
                </button>

                <a
                  className="project-item__button"
                  href={`${REPO}/tree/main/${project.folder}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} folder on GitHub`}
                >
                  View on GitHub
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="projects__more">
        See everything in the{" "}
        <a href={REPO} target="_blank" rel="noopener noreferrer">
          full repository on GitHub
        </a>
        .
      </p>

      {previewing && (
        <PreviewModal
          key={previewing.title}
          title={previewing.title}
          images={previewing.images}
          onClose={() => setPreviewing(null)}
        />
      )}
    </section>
  );
}
