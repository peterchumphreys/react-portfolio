import CarouselItem from "./CarouselItem"
import ""

type CarouselProps = {
  slides:any,
  activeIndex: number,
  handlePrevious: () => void,
  handleNext:  () => void
}


const Carousel = ({
  slides,
  activeIndex,
  handlePrevious,
  handleNext
}: CarouselProps) => {
  const getPosition = (index:number, activeIndex:number): string => {
    if (index === activeIndex) {
      return "center";
    }
    if (activeIndex === 0 && index === slides.length - 1) {
      return "left";
    }
    if (index > activeIndex || (slides.length > 2 && activeIndex === slides.length - 1 && index === 0)) {
      return "right";
    }
    return "left"
  }
  return (
    <div className="carousel">
        <ol className="carousel-content">
          {
            slides?.map((slide:any, index:number) => (
              <CarouselItem
                isActive={activeIndex === index}
                position={getPosition(index, activeIndex)}
                slide={slide}
              />
            ))
          }
        </ol>
        <button
          className="prev carousel-control btn-modal"
          onClick={handlePrevious}
        >
          <i className="fas fa-arrow-left"></i>
        </button>
    </div>
  )
}

export default Carousel