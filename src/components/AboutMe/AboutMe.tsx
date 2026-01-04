import { FaFilePdf } from "react-icons/fa";
import { IoPersonCircleOutline } from "react-icons/io5";
import "./AboutMe.css"

const AboutMe = () => {
  return (
    <section id="about-me" className='section-bg'>
      <div className="container">
          <div id="about-me-text">
              <h2 className="section-heading"><IoPersonCircleOutline className="heading-icon"/><span>About Me</span></h2>
              <div className="description-container">
                <p>
                    I am a web designer and developer currently working as a full-stack developer at <a target="blank" href="https://www.hardindd.com/">Hardin Design &amp; Development</a> in Madison, Wisconsin. I graduated from Southwest Wisconsin Technical College in 2019 with an A.A.S. in Graphic &amp; Web Design and attained a B.S. in Computer Science from the University of Wisconsin - Platteville in 2022.
                    <br/><br/>
                    Having been described as a proverbial “unicorn” by my instructors, I am both creative and analytical with a broad, diverse skill set.  I specialize in and have a particular passion for designing and developing beautiful, intuitive front-end interfaces.  I also have experience with back-end development, software engineering and graphic design.  Additionally, I am an extremely proficient writer, a dedicated worker and someone who just generally likes to get things done in the best manner possible.
                    <br/><br/>
                    I am elated to be able to share my portfolio with you and hope to be in contact with you soon!
                </p>
                <a style={{alignSelf:"center"}} className="btn btn-primary btn-center" href="src/assets/pdf/peter-humphreys-resume-2024.pdf" target="_blank"><FaFilePdf /> View my Resume</a>
              </div>

          </div>
      </div>
    </section>
  )
}

export default AboutMe