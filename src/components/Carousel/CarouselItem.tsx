import "./Carousel.css"

type CarouselItemProps = {
  position: string,
  isActive: boolean,
  slide:any,
}

const CarouselItem = ({ isActive, slide, position }: CarouselItemProps) => {
  return (
    <li className={`carousel-item ${position} ${ isActive ? "active " : ""}`}>
      <div className="container carousel-content">
        {
          <img
            src={slide.image.url}
            alt={slide.image.imgAltText}
            className="img-fluid"
          />
        }
      </div>
    </li>
  )
}

export default CarouselItem;