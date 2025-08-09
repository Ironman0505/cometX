import {FaGithub} from 'react-icons/fa';
import projectList from '../projects.json';

export default function Projects() {

    // As of Now just dont show any projects.... Display Coming Soon.
    
    if (projectList.length === 1) {
      return (
        <section id="projects">
          <h2>Projects</h2>
          <p>Coming Soon...</p>
        </section>
      );
    }
  

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projectList.map((proj, idx) => (
          <div className="project-card" key={idx}>
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            <div className="project-buttons">
                <div className="project-button">
                <a href={proj.source} target="_blank" rel="noopener noreferrer">Code <FaGithub /> </a>
                </div>

                <div className="project-button">
                <a href={proj.demo} target="_blank" rel="noopener noreferrer">View More</a>
                </div>
              
            </div>
            <div className="skills-tags">
              {proj.skills.map((skill, i) => <span className='skill-tag' key={i}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
