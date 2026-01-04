import "./Footer.css";

const Footer = () => {
  return (
    <div className= "footer-content">
        <div className="container">
            <div id="personal-info">
                <ul>
                <li>1.608.778.9919</li>
                <hr />
                <li>3739 County Road A<br />Lancaster, WI 53813</li>
                </ul>
            </div>
            <div id="links">
                <a href="https://www.behance.net/hum5261bc61" className="professional-link" target="_blank">
                    <i className="fab fa-behance"></i>
                </a>
                <a href="https://github.com/PeterHumphreys" className="professional-link"  target="_blank">
                    <i className="fab fa-github"></i>
                </a>
                <a href="https://www.linkedin.com/in/peter-humphreys-4b6a7024b/" className="professional-link"  target="_blank">
                    <i className="fab fa-linkedin"></i>
                </a>
            </div>
            <p className="footer-copyright">&copy; Copyright <span id="year">{ new Date().getFullYear() }</span> Peter Humphreys</p>
        </div>
    </div>
  )
}

export default Footer