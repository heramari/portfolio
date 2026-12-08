import { useState } from "react";
import "./css/header.css"

const profile = {
  name: "Haira Marie D. Espinocilla",
  title: "BS Computer Science",
  school: "University of the Philippines Los Banos",
  email: "haira.espinocilla@gmail.com",
  photo: "/photo.jpg",
  resume: "https://drive.google.com/file/d/1bUHi0Qlyd4o5FrxyY1RKF_mk0WC7q1Xb/view?usp=sharing", 
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/haira-espinocilla/"}
  ],
};

export default function Header() {
  const [photoFailed, setPhotoFailed] = useState(false);

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <header className="site-header">
      <div className="site-header__inner">
        {photoFailed ? (
          <div className="site-header__photo site-header__photo--fallback" aria-hidden="true">
            {initials}
          </div>
        ) : (
          <img
            className="site-header__photo"
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            onError={() => setPhotoFailed(true)}
          />
        )}

        <div className="site-header__info">
          <h1 className="site-header__name">{profile.name}</h1>
          <p className="site-header__title">{profile.title}</p>
          <p className="site-header__school">{profile.school}</p>

          <a className="site-header__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <nav className="site-header__links" aria-label="Profile links">
            {profile.links.map((link, i) => (
              <span key={link.label}>
                {i > 0 && <span className="site-header__sep"> | </span>}
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>

        <a className="site-header__cta" href={profile.resume} target="_blank" rel="noopener noreferrer">
          View resume
        </a>
      </div>
    </header>
  );
}
