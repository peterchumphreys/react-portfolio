import { useEffect, useState } from "react"
import "../DisplayModal/DisplayModal.css"
import { link, project, technology } from "../../types";
import DisplayModalHeader from "../DisplayModal/DisplayModalHeader.tsx"
import { FaAngleUp } from "react-icons/fa";
import { useParams } from "react-router";
import { projects } from "../../helpers/data.ts";
import Footer from "../Footer/Footer.tsx";

type Props = {
}

const Project = ({
}: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const item = projects.find((proj: project) => proj.id == id)
  const modalContent = item?.modalContent
  console.log(modalContent)
  console.log("modalContent")
  return (
    <>
      <section className="section-bg">
        <div className="container">
            <div className="">
                <div className="modal-body custom-modal container">
                  <div className="modal-content">
                    <h2 className={`${modalContent.icon ? 'section-heading' : ''}`}>
                      {
                        modalContent.icon && <><img className="img-fluid icon heading-icon" src={modalContent.icon.url} alt={modalContent.icon.altText}/></>
                      }
                      <span>{modalContent.title}</span>
                    </h2>
                    <p>{(modalContent.description)}</p>
                    <br />
                    <br/>
                    <h3>Tools Used</h3>
                    <div className="tech-list">
                      {modalContent.technologies.map((tech:technology) => <img className="img-fluid icon" src={tech.icon.url} alt={tech.icon.altText} />)}
                    </div>
                    <br/>
                    <div className="link-list">
                    {
                      modalContent.links?.map((link:link) => (
                        <a
                          href={link.url}
                          title={link.title}
                          className="btn btn-primary"
                          target="_blank"
                        >
                          {link.text}
                        </a>
                    ))
                    }
                    </div>
                  </div>
                  <div className="">
                  {
                    item?.slides.map((slide:any) => (
                      <div className="modal-slide-container">
                          <img
                            src={slide.image.url}
                            alt={slide.image.imgAltText}
                            className="img-fluid"
                          />
                      </div>
                    ))
                  }
                  </div>
              </div>
            </div>
        </div>
      </section>
    <footer className='section-bg'>
      <Footer />
    </footer>
    </>
  )
}

export default Project