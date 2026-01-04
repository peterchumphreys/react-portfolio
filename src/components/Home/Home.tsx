import React from 'react'
import Hero from '../Hero/Hero'
import AboutMe from '../AboutMe/AboutMe'
import Experience from '../Experience/Experience'
import MyWork from '../MyWork/MyWork'
import ContactMe from '../ContactMe/ContactMe'
import Footer from '../Footer/Footer'

type Props = {}

const Home = (props: Props) => {
  return (
    <>
        <Hero />
    <AboutMe />
    <Experience />
    <MyWork />
    <footer className='section-bg'>
      <ContactMe />
      <Footer />
    </footer>
    </>
  )
}

export default Home