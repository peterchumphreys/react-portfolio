import "./ContactMe.css";
import { CiMail } from "react-icons/ci";

const ContactMe = () => {
  return (
    <section id="contact-me" className="section-bg">
        <div className="container">
            <h2 className="section-heading"><CiMail className="heading-icon"/><span>Contact Me</span></h2>
            <form id="contact">
                <div className="input-group" id="fuddy-wuddy-huddy-buddy">
                    <input type="text" name="name" id="name-field" placeholder="Name" />
                </div>
                <div className="input-group">
                    <input type="text" name="name_2" id="name-field-2" placeholder="Name" />
                </div>
                <div className="input-group">
                    <input type="email" name="email" id="email-field" placeholder="Email Address" required />
                </div>
                <div className="textarea-group">
                    <textarea name="message" id="message-field" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn-primary" id="submit-btn">Submit</button>
            </form>
        </div>
        <svg preserveAspectRatio="none" viewBox="0 0 1500 50" height="35" width="100%" version="1.1" xmlns="http://www.w3.org/2000/svg" className="svg-arrow-white" style={{display:"block"}}>
            <polygon className="cls-1" points="750 0 0 50 1500 50 750 0" fill="#fff"></polygon>
        </svg>
    </section>
  )
}

export default ContactMe