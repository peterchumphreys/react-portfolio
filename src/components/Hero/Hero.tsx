import "./Hero.css"

const Hero = () => {
  const greetingMessage = (): string => {
    const hour = new Date().getHours();
    if (hour >= 12 && hour <= 17) {
      return "Good Afternoon!";
    }
    if (hour > 17) {
      return "Good Evening!";
    }
    return "Good Morning!";
  }
  return (
  <section id="hero" className="section-bg">
    <div className="container">
        <div id="headshot" className="img-container">
            <img src="/src/assets/images/peter-humphreys-portfolio-picture-2021.jpg" alt="Peter Humphreys Headshot"/>
        </div>
        <div id="greeting-container">
            <h1><span id="greeting">{greetingMessage()} </span>I'm<span id="name">&nbsp;Peter Humphreys.</span></h1>
            <h2 className="tagline typed-out">Creative.  Analytical.  Determined.</h2>
            <a className="btn btn-primary" href="#my-work">Explore my Work</a>
        </div>
    </div>
  </section>
  )
}

export default Hero