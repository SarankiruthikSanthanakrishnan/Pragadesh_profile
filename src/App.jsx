import React from 'react';
import photo from './assets/photo.png'; // Correctly importing the image asset

// ============================================================================
// DATA SOURCE
// ============================================================================
const portfolioData = {
  photo: photo, // Using the imported image variable
  name: "PRAGADESH RAJESHKANNAN",
  title: "BIO MEDICAL ENGINEER",
  contact: {
    location: "Thanjavur, Tamilnadu",
    phone: "8610728748",
    email: "pragadeshvictor@gmail.com"
  },
  summary: "Detail-oriented and innovative Biomedical Engineer with a strong foundation in medical device design, diagnostics, and healthcare technology integration. Proficient in applying engineering principles to develop, test, and maintain medical equipment and software solutions that improve patient care. Skilled in problem-solving, regulatory compliance, and cross-functional collaboration with medical professionals. Passionate about advancing healthcare through technology and continuous learning in medical innovations.",
  education: [
    {
      degree: "Bachelor of engineering, Bio-medical engineering",
      institution: "GNANAMANI COLLEGE OF TECHNOLOGY",
      details: ["2022-Present", "CGPA: 7.172"]
    },
    {
      degree: "Higher Secondary Education (Mathematics/Biology)",
      institution: "Mount carmel matriculation higher secondary school",
      details: ["2021-2022", "Score: 45.8%"]
    },
    {
      degree: "Secondary Education",
      institution: "Mount carmel matriculation higher secondary school",
      details: ["2019-2020", "Score: 58.8%"]
    }
  ],
  skills: {
    "Engineering & Design": ["Product design", "Troubleshooting"],
    "Technical Skills": ["C"],
    "Domain Knowledge": ["Medical knowledge"],
    "Analytical Skills": ["Analytical thinking"]
  },
  experience: [
    {
      title: "Hands on experience",
      institution: "MVK hospital",
      date: "25.07.2025"
    },
    {
      title: "Embedded system",
      institution: "Emglitz technologies",
      date: "07.01.2025"
    },
    {
      title: "Advanced hands on training on critical care equipment",
      institution: "Mahendra college of engineering",
      date: "18.10.2024"
    },
    {
      title: "Application of ultrasound machine",
      institution: "Cyrix healthcare pvt ltd",
      date: "27.04.2024"
    }
  ],
  interests: ["Biomedical devices", "Medical imaging", "Data analysis", "Drug delivery systems"],
  languages: ["Tamil", "English"]
};

// ============================================================================
// CHILD COMPONENTS
// ============================================================================

const Section = ({ title, children }) => (
  <section className="section">
    <h2 className="section-title">{title}</h2>
    <div className="section-content">{children}</div>
  </section>
);

const Header = ({ name, title, contact, photo }) => (
  <>
    <header className="header">
      <img src={photo} alt={`${name}'s profile photo`} />
      <h1 className="header-name">{name}</h1>
      <h2 className="header-title">{title}</h2>
    </header>
    <div className="contact-info">
      <span>{contact.location}</span>•
      <span>{contact.phone}</span>•
      <span>{contact.email}</span>
    </div>
  </>
);

const ExperienceItem = ({ experience }) => (
  <div className="item-container">
    <div className="item-header">{experience.title}</div>
    <div className="item-subheader">{experience.institution} | {experience.date}</div>
  </div>
);

const EducationItem = ({ education }) => (
  <div className="item-container">
    <div className="item-header">{education.degree}</div>
    <div className="item-subheader">{education.institution}</div>
    <ul className="item-details">
      {education.details.map((detail, i) => <li key={i}>{detail}</li>)}
    </ul>
  </div>
);


// ============================================================================
// MAIN PORTFOLIO COMPONENT
// ============================================================================

const App = () => {
  return (
    <div className="portfolio-container">
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background-color: #181a1b; /* Dark page background */
        }
        .portfolio-container {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          max-width: 800px;
          margin: 40px auto;
          padding: 30px;
          border: 1px solid #3f4347;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
          border-radius: 8px;
          color: #e8e6e3; /* Primary light text color */
          background-color: #282a2c; /* Dark card background */
        }
        .header {
          text-align: center;
          margin-bottom: 25px;
        }
        .header img {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 3px solid #5f6368; /* Updated border color for image */
          object-fit: cover;
          margin-bottom: 10px;
        }
        .header-name {
          font-size: 2.5em;
          margin: 0;
          color: #61afef; /* Accent color for name */
        }
        .header-title {
          font-size: 1.3em;
          margin: 5px 0 0;
          color: #9d9d9d; /* Softer color for subtitle */
          font-weight: 300;
        }
        .contact-info {
          text-align: center;
          margin-bottom: 30px;
          font-size: 0.95em;
          color: #9d9d9d; /* Softer color for contact */
        }
        .contact-info span {
          margin: 0 10px;
        }
        .section {
          margin-bottom: 25px;
        }
        .section-title {
          font-size: 1.4em;
          color: #61afef; /* Accent color for section titles */
          border-bottom: 2px solid #3f4347; /* Updated border color */
          padding-bottom: 8px;
          margin-bottom: 15px;
        }
        .summary-text {
          font-size: 1em;
          line-height: 1.6;
          text-align: justify;
        }
        .item-container {
          margin-bottom: 15px;
        }
        .item-header {
          font-size: 1.1em;
          font-weight: bold;
          color: #e8e6e3; /* Primary light text color */
        }
        .item-subheader {
          font-style: italic;
          color: #9d9d9d; /* Softer color for subheadings */
          margin-top: 2px;
        }
        .item-details {
          list-style: none;
          padding-left: 0;
          margin: 5px 0 0;
          color: #9d9d9d; /* Softer color for details */
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 15px;
        }
        .skill-category-title {
          font-weight: bold;
          margin-bottom: 8px;
          color: #e8e6e3; /* Primary light text color */
        }
        .skills-list, .interests-list, .languages-list {
          list-style: inside;
          padding-left: 0;
        }
        .skills-list li, .interests-list li, .languages-list li {
          margin-bottom: 5px;
        }
        .two-column-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
      `}</style>

      <Header name={portfolioData.name} title={portfolioData.title} contact={portfolioData.contact} photo={portfolioData.photo} />

      <Section title="Professional Summary">
        <p className="summary-text">{portfolioData.summary}</p>
      </Section>

      <section title="Education">
        {portfolioData.education.map((edu, index) => <EducationItem key={index} education={edu} />)}
      </section>

      <section title="Core Competencies & Skills">
        <div className="skills-grid">
          {Object.entries(portfolioData.skills).map(([category, skillList]) => (
            <div key={category}>
              <div className="skill-category-title">{category}</div>
              <ul className="skills-list">
                {skillList.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section title="Professional Training & Hands-on Experience">
        {portfolioData.experience.map((exp, index) => <ExperienceItem key={index} experience={exp} />)}
      </section>

      <div className="two-column-layout">
        <Section title="Areas of Interest">
          <ul className="interests-list">
            {portfolioData.interests.map(interest => <li key={interest}>{interest}</li>)}
          </ul>
        </Section>
        <Section title="Languages">
          <ul className="languages-list">
            {portfolioData.languages.map(lang => <li key={lang}>{lang}</li>)}
          </ul>
        </Section>
      </div>

    </div>
  );
};

export default App;