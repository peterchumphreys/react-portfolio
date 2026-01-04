import { BsBriefcaseFill } from "react-icons/bs";
import { experienceList } from "../../helpers/data";
import ExperienceItem from "./ExperienceItem";
import "./Experience.css"

const Experience = () => {
  return (
    <section id="about-me" className='section-bg'>
      <div className="container">
          <div id="experience">
              <h2 className="section-heading"><BsBriefcaseFill className="heading-icon"/><span>Experience</span></h2>
              <div className="description-container">
              {
                experienceList.map((experience) => <ExperienceItem experience={experience} key={`e-${experience.id}`}/>)
              }
              </div>
          </div>
      </div>
    </section>
  )
}

export default Experience