import { useEffect, useState } from "react";
import "./Nav.css";
import { RiMenu2Line } from "react-icons/ri";
import { RiCloseFill } from "react-icons/ri";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import DarkLightToggle from "../DarkLightToggle/DarkLightToggle";
import useScrollPosition from "../../hooks/useScrollPosition";

const Nav = () => {
  const [isActive, setIsActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollPositionY } = useScrollPosition();
  const SCROLL_BREAKPOINT = 50;

  useEffect(() => {
    if (scrollPositionY > SCROLL_BREAKPOINT && !isScrolled) {
      setIsScrolled(true);
    }
    else if (scrollPositionY <= SCROLL_BREAKPOINT && isScrolled) {
      setIsScrolled(false);
    }
  }, [scrollPositionY])

  return (
    <>
      <div className="navbar-facade">
        <a
          className="menu-toggle rounded navbar-expand"
          onClick={() => setIsActive(!isActive)}
        >
          {
            isActive ? <RiCloseFill /> : <RiMenu2Line />
          }
        </a>
      </div>
      <nav className={`ph-nav ${isActive ? "active" : ""} ${isScrolled ? "nav-scrolled" : ""}`}>
        <div className="logo">
          <a href="#hero"><img className="img-fluid" src="/src/assets/images/peter-humphreys-logo.svg" alt="Peter Humphreys Logo" /></a>
        </div>
        <ul className="nav-links">
          <li className="nav-item">
          <a href="#about-me">About Me</a>
          </li>
          <li className="nav-item">
          <a href="#experience">Experience</a>
          </li>
          <li className="nav-item">
          <a href="#my-work">My Work</a>
          </li>
          <li className="nav-item">
          <a href="#contact-me">Contact Me</a>
          </li>
          <li className="nav-item professional-links">
            <ul> 
                <li>
                    <a href="https://www.behance.net/hum5261bc61" target="_blank">
                    <FaBehance />
                    </a>
                </li>               
                <li>
                    <a href="https://github.com/PeterHumphreys" target="_blank" id="git-hub-link" >
                    <FaGithub />
                    </a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/peter-humphreys-4b6a7024b/" target="_blank">
                    <FaLinkedin />
                    </a>
                </li>
            </ul>
          </li>
          <li className="dark-light-toggle">
            <DarkLightToggle />
          </li>
        </ul>
      </nav>
    </>
    
  )
}

export default Nav