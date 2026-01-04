import { useEffect, useState } from "react"
import "./DisplayModal.css"
import { link, technology } from "../../types";
import DisplayModalHeader from "./DisplayModalHeader"
import { FaAngleUp } from "react-icons/fa";

type Props = {
  item: any,
  show: boolean,
  toggleShow: () => void
}

const DisplayModal = ({
  item,
  show,
  toggleShow
}: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showCarousel, setShowCarousel] = useState(false);
  
  const handlePrevious = () => {
    const newActiveIndex = (activeIndex === 0) ? item.slides.length - 1 : activeIndex - 1
    setActiveIndex(newActiveIndex);
  }

  const handleNext = () => {
    const newActiveIndex = (activeIndex === item.slides.length - 1) ? 0 : activeIndex + 1
    setActiveIndex(newActiveIndex);
  }

  useEffect(() => {
    if (!show) {
      setActiveIndex(0);
    }
  }, [show])

  const {
    modalContent
  } = item;
  console.log(modalContent)
  return (
    <div className={`modal ${show ? "modal-active" : ""}`}>
      <div className="modal-dialog">
          <DisplayModalHeader
            title={item.title}
            icon={item.icon}
            toggleShow={toggleShow}
          />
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
            <div className="modal-slides">
            {
              item.slides.map((slide:any) => (
                <div className="project-images">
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
  )
}

export default DisplayModal