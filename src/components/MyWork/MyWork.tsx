import Gallery from "../Gallery/Gallery"
import { projects } from "../../helpers/data"
import { GoCodeSquare } from "react-icons/go";

const MyWork = () => {
  return (
    <section id="my-work" className='section-bg'>
      <div className="container">  
      <h2 className="section-heading"><GoCodeSquare className="heading-icon"/><span>My Work</span></h2>
      <div className="description-container">
          <p>Please take the time to peruse my portfolio. These are some projects which I am particularly proud of and thoroughly showcase the full range of my talents. If you are particularly fond of a work or have any suggestions (I strive for constant improvement), please feel free to <a href="#contact-me" id="contact-me-link">contact me.</a></p>
      </div>
        <Gallery
          items={projects}
        />
      </div>
  </section>
  )
}

export default MyWork